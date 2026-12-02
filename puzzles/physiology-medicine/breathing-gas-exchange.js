// Generated from content/puzzles/breathing-gas-exchange.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "breathing-gas-exchange",
  "title": "Breathing and gas exchange",
  "category": "physiology-medicine",
  "info": {
    "citations": [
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
        "title": "Transport of Gases",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-5-transport-of-gases"
      }
    ]
  },
  "clusters": [
    {
      "id": "breathing-mechanics",
      "name": "Breathing mechanics",
      "color": "teal",
      "fact": "Breathing changes chest volume and pressure to move air: quiet inhalation uses muscle contraction, while quiet exhalation mostly follows elastic recoil.",
      "terms": [
        "diaphragm",
        "inhalation",
        "exhalation",
        "intercostal muscles"
      ],
      "seeds": [
        "diaphragm",
        "inhalation"
      ],
      "termInfo": {
        "diaphragm": {
          "text": "The dome-shaped muscle beneath the lungs; when it contracts and moves downward, the chest cavity expands and air is drawn in.",
          "links": [
            {
              "href": "wiki:Thoracic diaphragm"
            },
            {
              "href": "https://newsnetwork.mayoclinic.org/discussion/mayo-clinic-q-and-a-how-belly-breathing-benefits-your-body-mind/"
            }
          ]
        },
        "inhalation": {
          "text": "Breathing in: expansion of the chest lowers pressure inside the lungs, drawing air through the airways.",
          "links": [
            {
              "href": "wiki:Inhalation"
            }
          ]
        },
        "exhalation": {
          "text": "Breathing out: at rest, the breathing muscles relax and elastic recoil pushes air from the lungs.",
          "links": [
            {
              "href": "wiki:Exhalation"
            }
          ]
        },
        "intercostal muscles": {
          "text": "Muscles between the ribs that help expand or compress the chest during breathing.",
          "links": [
            {
              "href": "wiki:Intercostal muscles"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Breathing"
          },
          {
            "href": "https://www.mayo.edu/research/departments-divisions/department-physiology-biomedical-engineering/research/physiology"
          }
        ]
      }
    },
    {
      "id": "alveolar-gas-exchange",
      "name": "Alveolar gas exchange",
      "color": "blue",
      "fact": "Across the thin alveolar-capillary membrane, oxygen diffuses into blood while carbon dioxide diffuses into the alveoli.",
      "terms": [
        "alveoli",
        "pulmonary capillaries",
        "diffusion",
        "partial pressure"
      ],
      "seeds": [
        "alveoli",
        "diffusion"
      ],
      "termInfo": {
        "alveoli": {
          "text": "Millions of tiny air sacs that provide a large, thin surface where the lungs exchange gases with blood.",
          "links": [
            {
              "href": "wiki:Pulmonary alveolus"
            },
            {
              "href": "https://www.mayoclinic.org/airways-and-air-sacs-of-the-lungs/img-20008294"
            }
          ]
        },
        "pulmonary capillaries": {
          "text": "Microscopic blood vessels wrapped around the alveoli, bringing blood close enough for oxygen and carbon dioxide to cross.",
          "links": [
            {
              "href": "wiki:Pulmonary circulation"
            },
            {
              "href": "https://www.mayoclinic.org/airways-and-air-sacs-of-the-lungs/img-20008294"
            }
          ]
        },
        "diffusion": {
          "text": "The passive movement of gases down a partial-pressure gradient, requiring no direct expenditure of cellular energy.",
          "links": [
            {
              "href": "wiki:Diffusion"
            },
            {
              "href": "https://www.mayoclinic.org/diseases-conditions/pneumonitis/diagnosis-treatment/drc-20352628"
            }
          ]
        },
        "partial pressure": {
          "text": "The pressure contributed by one gas in a mixture; differences in oxygen and carbon dioxide partial pressure drive their diffusion.",
          "links": [
            {
              "href": "wiki:Partial pressure"
            },
            {
              "href": "https://www.mayoclinic.org/symptoms/hypoxemia/basics/definition/sym-20050930"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Gas exchange"
          },
          {
            "href": "https://www.mayoclinic.org/airways-and-air-sacs-of-the-lungs/img-20008294"
          }
        ]
      }
    },
    {
      "id": "blood-gas-transport",
      "name": "Blood gas transport",
      "color": "amber",
      "fact": "Most oxygen travels bound to hemoglobin in red blood cells, while most carbon dioxide is converted to bicarbonate and carried in plasma.",
      "terms": [
        "hemoglobin",
        "red blood cells",
        "oxygen saturation",
        "bicarbonate"
      ],
      "seeds": [
        "hemoglobin",
        "red blood cells"
      ],
      "termInfo": {
        "hemoglobin": {
          "text": "The iron-containing protein in red blood cells that binds oxygen in the lungs and releases it to tissues.",
          "links": [
            {
              "href": "wiki:Hemoglobin"
            },
            {
              "href": "https://www.mayoclinic.org/tests-procedures/hemoglobin-test/about/pac-20385075"
            }
          ]
        },
        "red blood cells": {
          "text": "Flexible blood cells packed with hemoglobin, specialized to carry respiratory gases through the circulation.",
          "links": [
            {
              "href": "wiki:Red blood cell"
            },
            {
              "href": "https://www.mayoclinic.org/diseases-conditions/anemia/symptoms-causes/syc-20351360"
            }
          ]
        },
        "oxygen saturation": {
          "text": "The percentage of hemoglobin binding sites occupied by oxygen; a pulse oximeter estimates this value noninvasively.",
          "links": [
            {
              "href": "wiki:Oxygen saturation (medicine)"
            },
            {
              "href": "https://www.mayoclinic.org/symptoms/hypoxemia/basics/definition/sym-20050930"
            }
          ]
        },
        "bicarbonate": {
          "text": "The ion that carries most carbon dioxide through blood plasma after carbon dioxide is converted inside red blood cells.",
          "links": [
            {
              "href": "wiki:Bicarbonate"
            },
            {
              "href": "https://www.mayocliniclabs.com/test-catalog/overview/876"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Physics of respiration"
          },
          {
            "href": "https://www.mayo.edu/research/labs/human-integrative-physiology-clinical-pharmacology/overview"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "ventilation",
      "term": "ventilation",
      "clusters": [
        0,
        1
      ],
      "fact": "Ventilation bridges mechanics and exchange: each breath refreshes alveolar air, preserving the pressure gradients that let oxygen and carbon dioxide diffuse.",
      "info": {
        "text": "The bulk movement of air into and out of the lungs, continually refreshing the gases available at the alveoli.",
        "links": [
          {
            "href": "wiki:Breathing"
          },
          {
            "href": "https://www.mayoclinic.org/diseases-conditions/copd/diagnosis-treatment/drc-20353685"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "inhalation",
        "alveoli"
      ]
    },
    {
      "id": "oxygen",
      "term": "oxygen",
      "clusters": [
        1,
        2
      ],
      "fact": "Oxygen bridges exchange and transport: it diffuses from alveoli into pulmonary capillaries, then binds hemoglobin for delivery to tissues.",
      "info": {
        "text": "A respiratory gas taken up in the lungs and carried mainly by hemoglobin to support aerobic metabolism throughout the body.",
        "links": [
          {
            "href": "wiki:Oxygen"
          },
          {
            "href": "https://www.mayo.edu/research/labs/human-integrative-physiology-clinical-pharmacology/overview"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "diffusion",
        "hemoglobin"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Moving air, exchanging gases, and carrying them in blood",
    "summary": "Follow oxygen from the air into circulation and carbon dioxide in the opposite direction.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Breathing moves air between the atmosphere and the lungs. **Gas exchange** moves oxygen and carbon dioxide between air and blood. These processes work together, and each depends on a different kind of pressure difference.\n\nDuring quiet **inhalation**, the **diaphragm** contracts and moves downward. The external **intercostal muscles** help lift the ribs. As the chest expands, pressure inside the lungs briefly falls below atmospheric pressure and air flows inward. During quiet **exhalation**, the muscles relax and elastic recoil reduces the volume of the lungs, pushing air out. **Ventilation** is this repeated movement of air. It replaces some of the air in the lungs with each breath.\n\nAt the ends of small airways are **alveoli**, tiny air sacs surrounded by **pulmonary capillaries**. The thin surface between air and blood lets gases move by **diffusion**. Each gas moves from higher to lower **partial pressure**, a measure of its contribution to pressure. Oxygen moves from alveolar air into the blood, while carbon dioxide moves from blood into the alveoli. Ventilation helps maintain those gradients.\n\nMost oxygen in blood is carried by **hemoglobin**, a protein in **red blood cells**. **Oxygen saturation** describes the fraction of hemoglobin’s oxygen-binding sites that are occupied. Carbon dioxide takes a different route. Much of it is converted to **bicarbonate** and carried in the blood plasma. In the lungs, that reaction can reverse, releasing carbon dioxide for exhalation. Airflow, diffusion, and transport in blood each complete a different part of the journey."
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
      "puzzleId": "breathing-gas-exchange",
      "puzzleRevision": "fnv1a32:a1b20859",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:diaphragm": {
          "x": 256.98,
          "y": 167.68,
          "pinned": false
        },
        "term:inhalation": {
          "x": 358.77,
          "y": 132.07,
          "pinned": false
        },
        "term:exhalation": {
          "x": 158.24,
          "y": 124.31,
          "pinned": false
        },
        "term:intercostal muscles": {
          "x": 262.24,
          "y": 31.58,
          "pinned": false
        },
        "term:alveoli": {
          "x": 449.8,
          "y": 177.07,
          "pinned": false
        },
        "term:pulmonary capillaries": {
          "x": 501.94,
          "y": 302.89,
          "pinned": false
        },
        "term:diffusion": {
          "x": 374.1,
          "y": 239.92,
          "pinned": false
        },
        "term:partial pressure": {
          "x": 567.6,
          "y": 152.01,
          "pinned": false
        },
        "term:hemoglobin": {
          "x": 277.8,
          "y": 309.71,
          "pinned": false
        },
        "term:red blood cells": {
          "x": 165.55,
          "y": 250.85,
          "pinned": false
        },
        "term:oxygen saturation": {
          "x": 179.17,
          "y": 399.02,
          "pinned": false
        },
        "term:bicarbonate": {
          "x": 314.05,
          "y": 417.95,
          "pinned": false
        },
        "term:ventilation": {
          "x": 456.19,
          "y": 72.57,
          "pinned": false
        },
        "term:oxygen": {
          "x": 372.86,
          "y": 335.16,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1826.34,
        "score": 1826.338776189804
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:27:59.563Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "breathing-gas-exchange",
      "puzzleRevision": "fnv1a32:a1b20859",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 725.95,
          "y": 257.28,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 439.43,
          "pinned": false
        },
        "cluster:2": {
          "x": 234.05,
          "y": 257.28,
          "pinned": false
        }
      },
      "bridges": {
        "term:ventilation": {
          "x": 529.44,
          "y": 274.82,
          "pinned": false
        },
        "term:oxygen": {
          "x": 301.87,
          "y": 403.51,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "diaphragm",
          "inhalation",
          "exhalation",
          "intercostal muscles"
        ],
        "cluster:1": [
          "alveoli",
          "pulmonary capillaries",
          "diffusion",
          "partial pressure"
        ],
        "cluster:2": [
          "hemoglobin",
          "red blood cells",
          "oxygen saturation",
          "bicarbonate"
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
        "totalLength": 187.33721244388573
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:28:01.868Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "breathing-gas-exchange",
      "puzzleRevision": "fnv1a32:a1b20859",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:diaphragm": {
          "x": 806.17,
          "y": 364
        },
        "term:inhalation": {
          "x": 540.41,
          "y": 458.44
        },
        "term:exhalation": {
          "x": 796.84,
          "y": 475.47
        },
        "term:intercostal muscles": {
          "x": 687.35,
          "y": 568
        },
        "term:alveoli": {
          "x": 435.68,
          "y": 470.65
        },
        "term:pulmonary capillaries": {
          "x": 194.6,
          "y": 572.72
        },
        "term:diffusion": {
          "x": 375.12,
          "y": 296.53
        },
        "term:partial pressure": {
          "x": 135.17,
          "y": 414.91
        },
        "term:hemoglobin": {
          "x": 263.29,
          "y": 279.97
        },
        "term:red blood cells": {
          "x": 183.2,
          "y": 168.06
        },
        "term:oxygen saturation": {
          "x": 243.38,
          "y": 27.58
        },
        "term:bicarbonate": {
          "x": 388.05,
          "y": 22
        },
        "term:ventilation": {
          "x": 466.38,
          "y": 366.34
        },
        "term:oxygen": {
          "x": 451.1,
          "y": 232.65
        },
        "cluster:0": {
          "x": 669.96,
          "y": 397.18
        },
        "cluster:1": {
          "x": 303.47,
          "y": 424.07
        },
        "cluster:2": {
          "x": 342.1,
          "y": 160.31
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:28:04.079Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:27:57.084Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
