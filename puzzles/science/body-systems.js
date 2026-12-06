// Generated from content/puzzles/body-systems.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "body-systems",
  "title": "Human body systems",
  "category": "science",
  "info": {
    "citations": [
      {
        "title": "Circulatory Pathways",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways"
      },
      {
        "title": "The Process of Breathing",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing"
      },
      {
        "title": "Gas Exchange",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange"
      },
      {
        "title": "Chemical Digestion and Absorption: A Closer Look",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look"
      }
    ]
  },
  "clusters": [
    {
      "id": "circulatory",
      "name": "Circulatory",
      "color": "teal",
      "fact": "The heart pumps blood through vessels. Blood carries oxygen and nutrients to tissues and transports carbon dioxide and other wastes away.",
      "terms": [
        "heart",
        "blood vessels",
        "pulse",
        "red blood cells"
      ],
      "seeds": [
        "heart",
        "blood vessels"
      ],
      "termInfo": {
        "heart": {
          "links": [
            {
              "href": "wiki:Heart"
            }
          ]
        },
        "blood vessels": {
          "links": [
            {
              "href": "wiki:Blood vessel"
            }
          ]
        },
        "pulse": {
          "links": [
            {
              "href": "wiki:Pulse"
            }
          ]
        },
        "red blood cells": {
          "text": "The blood cells that carry oxygen from the lungs to the rest of the body.",
          "links": [
            {
              "href": "wiki:Red blood cell"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Circulatory system"
          }
        ]
      }
    },
    {
      "id": "respiratory",
      "name": "Respiratory",
      "color": "blue",
      "fact": "The respiratory system exchanges oxygen and carbon dioxide between the air and the blood.",
      "terms": [
        "lungs",
        "alveoli",
        "diaphragm",
        "trachea"
      ],
      "seeds": [
        "lungs",
        "alveoli"
      ],
      "termInfo": {
        "lungs": {
          "links": [
            {
              "href": "wiki:Lung"
            }
          ]
        },
        "alveoli": {
          "links": [
            {
              "href": "wiki:Pulmonary alveolus"
            }
          ]
        },
        "diaphragm": {
          "text": "The dome-shaped muscle beneath the lungs that contracts to pull air in.",
          "links": [
            {
              "href": "wiki:Thoracic diaphragm"
            }
          ]
        },
        "trachea": {
          "text": "The windpipe — the tube that carries air between the throat and the lungs.",
          "links": [
            {
              "href": "wiki:Trachea"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Respiratory system"
          }
        ]
      }
    },
    {
      "id": "digestive",
      "name": "Digestive",
      "color": "amber",
      "fact": "The digestive system breaks food into nutrients the body can absorb and use.",
      "terms": [
        "stomach",
        "enzymes",
        "intestines",
        "esophagus"
      ],
      "seeds": [
        "stomach",
        "enzymes"
      ],
      "termInfo": {
        "stomach": {
          "links": [
            {
              "href": "wiki:Stomach"
            }
          ]
        },
        "enzymes": {
          "links": [
            {
              "href": "wiki:Enzyme"
            }
          ]
        },
        "intestines": {
          "links": [
            {
              "href": "wiki:Gastrointestinal tract"
            }
          ]
        },
        "esophagus": {
          "text": "The muscular tube that carries swallowed food from the throat to the stomach.",
          "links": [
            {
              "href": "wiki:Esophagus"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Digestive system"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "oxygen",
      "term": "oxygen",
      "clusters": [
        0,
        1
      ],
      "fact": "Oxygen diffuses into the blood in lung capillaries. Circulation carries it toward tissues, mostly bound to hemoglobin in red blood cells.",
      "info": {
        "links": [
          {
            "href": "wiki:Oxygen"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "heart",
        "lungs"
      ]
    },
    {
      "id": "nutrients",
      "term": "nutrients",
      "clusters": [
        0,
        2
      ],
      "fact": "Digestion breaks food into absorbable substances. Sugars and amino acids typically enter the blood, while many dietary fats enter lymph first and reach the blood later.",
      "info": {
        "links": [
          {
            "href": "wiki:Nutrient"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "blood vessels",
        "intestines"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "From a breath and a meal to working tissues",
    "summary": "Follow oxygen and nutrients through the respiratory, circulatory, and digestive systems.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "On a brisk walk, your muscles use oxygen and nutrients. Those materials enter the body by different routes, then circulation helps deliver them to tissues.\n\nWhen you breathe in, the **diaphragm** contracts and moves downward, expanding the space in the chest. Air passes through the **trachea** and branching airways to tiny air sacs called **alveoli**. Oxygen diffuses from those air sacs into nearby blood, while carbon dioxide diffuses from the blood into the air sacs to be breathed out.\n\nThe **heart** drives circulation. Its right side pumps blood to the lungs. Its left side receives blood returning from the lungs and pumps it through **blood vessels** to the body. Most of the oxygen travels attached to hemoglobin inside **red blood cells**. In tissues, oxygen can move out of the blood and into nearby cells. The **pulse** is the pressure wave you can feel in an artery as the heart pumps.\n\nFood reaches the **stomach** through the **esophagus**, a muscular tube. The stomach mixes food with acid and enzymes. **Enzymes** help break large food molecules into smaller ones. Most digestion and nutrient absorption occur in the **small intestine**. Sugars and amino acids typically enter the blood there, while many dietary fats first enter lymph vessels and reach the blood later. The **large intestine** absorbs some of the remaining water.\n\nThe lungs supply oxygen to the blood. The gut supplies absorbed nutrients. Circulation carries both toward tissues and brings carbon dioxide back toward the lungs. The three systems accomplish this through distinct processes that depend on one another."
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
      "puzzleId": "body-systems",
      "puzzleRevision": "fnv1a32:6c046479",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:heart": {
          "x": 446.05,
          "y": 337.68,
          "pinned": false
        },
        "term:blood vessels": {
          "x": 349.74,
          "y": 296.63,
          "pinned": false
        },
        "term:pulse": {
          "x": 490.71,
          "y": 403.44,
          "pinned": false
        },
        "term:red blood cells": {
          "x": 382.65,
          "y": 428.79,
          "pinned": false
        },
        "term:lungs": {
          "x": 451.78,
          "y": 172.48,
          "pinned": false
        },
        "term:alveoli": {
          "x": 428.03,
          "y": 90.04,
          "pinned": false
        },
        "term:diaphragm": {
          "x": 523.34,
          "y": 114.49,
          "pinned": false
        },
        "term:trachea": {
          "x": 527.52,
          "y": 212.8,
          "pinned": false
        },
        "term:stomach": {
          "x": 53.83,
          "y": 197.88,
          "pinned": false
        },
        "term:enzymes": {
          "x": 44.05,
          "y": 106.3,
          "pinned": false
        },
        "term:intestines": {
          "x": 140.65,
          "y": 250.56,
          "pinned": false
        },
        "term:esophagus": {
          "x": 135.41,
          "y": 142.84,
          "pinned": false
        },
        "term:oxygen": {
          "x": 449.27,
          "y": 255.09,
          "pinned": false
        },
        "term:nutrients": {
          "x": 232.86,
          "y": 306.5,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1523.99,
        "score": 1523.98589880139
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:21:55.573Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "body-systems",
      "puzzleRevision": "fnv1a32:6c046479",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 193.65,
          "pinned": false
        },
        "cluster:1": {
          "x": 262.39,
          "y": 380.18,
          "pinned": false
        },
        "cluster:2": {
          "x": 697.61,
          "y": 380.18,
          "pinned": false
        }
      },
      "bridges": {
        "term:oxygen": {
          "x": 426.35,
          "y": 342.07,
          "pinned": false
        },
        "term:nutrients": {
          "x": 533.65,
          "y": 342.07,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "heart",
          "blood vessels",
          "pulse",
          "red blood cells"
        ],
        "cluster:1": [
          "lungs",
          "alveoli",
          "diaphragm",
          "trachea"
        ],
        "cluster:2": [
          "stomach",
          "enzymes",
          "intestines",
          "esophagus"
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
        "totalLength": 184.77800289076623
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:21:57.660Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "body-systems",
      "puzzleRevision": "fnv1a32:6c046479",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:heart": {
          "x": 535,
          "y": 175.33
        },
        "term:blood vessels": {
          "x": 438.93,
          "y": 231.85
        },
        "term:pulse": {
          "x": 401.38,
          "y": 22
        },
        "term:red blood cells": {
          "x": 563.87,
          "y": 22
        },
        "term:lungs": {
          "x": 613.5,
          "y": 328.44
        },
        "term:alveoli": {
          "x": 793.68,
          "y": 375.82
        },
        "term:diaphragm": {
          "x": 779.63,
          "y": 482.91
        },
        "term:trachea": {
          "x": 693.95,
          "y": 548.63
        },
        "term:stomach": {
          "x": 480.47,
          "y": 598
        },
        "term:enzymes": {
          "x": 378,
          "y": 598
        },
        "term:intestines": {
          "x": 409.42,
          "y": 394.2
        },
        "term:esophagus": {
          "x": 281,
          "y": 565.33
        },
        "term:oxygen": {
          "x": 565.41,
          "y": 256.42
        },
        "term:nutrients": {
          "x": 503.84,
          "y": 334.27
        },
        "cluster:0": {
          "x": 459.68,
          "y": 105.98
        },
        "cluster:1": {
          "x": 661.04,
          "y": 419.12
        },
        "cluster:2": {
          "x": 421.43,
          "y": 505.4
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:22:00.746Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:21:52.955Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
