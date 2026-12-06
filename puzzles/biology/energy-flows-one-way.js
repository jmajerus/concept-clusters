// Generated from content/puzzles/energy-flows-one-way.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "energy-flows-one-way",
  "title": "Why energy flows one way",
  "category": "biology",
  "categories": [
    "biology",
    "physics"
  ],
  "info": {
    "text": "The two thermodynamic rules underneath every living process, and why they make energy take a one-way trip while matter comes back around.",
    "citations": [
      {
        "title": "Biology 2e, 6.3: The Laws of Thermodynamics",
        "publisher": "OpenStax, Rice University",
        "url": "https://openstax.org/books/biology-2e/pages/6-3-the-laws-of-thermodynamics"
      }
    ]
  },
  "clusters": [
    {
      "id": "the-two-laws",
      "name": "What the laws allow",
      "color": "teal",
      "fact": "Energy cannot be created or destroyed, but each transfer leaves less of it able to do work.",
      "terms": [
        "first law of thermodynamics",
        "second law of thermodynamics",
        "entropy",
        "free energy",
        "exergonic",
        "endergonic"
      ],
      "seeds": [
        "first law of thermodynamics",
        "second law of thermodynamics"
      ],
      "termInfo": {
        "first law of thermodynamics": {
          "text": "Energy is never created or destroyed — it only changes form or moves somewhere else.",
          "links": [
            {
              "href": "wiki:First law of thermodynamics"
            }
          ]
        },
        "second law of thermodynamics": {
          "text": "Every transfer leaves some energy in a form that can no longer be used to do work.",
          "links": [
            {
              "href": "wiki:Second law of thermodynamics"
            }
          ]
        },
        "entropy": {
          "text": "A measure of how much of a system's energy has become unavailable; it rises with every transfer.",
          "links": [
            {
              "href": "wiki:Entropy"
            }
          ]
        },
        "free energy": {
          "text": "The portion of a system's energy that is actually available to drive a change.",
          "links": [
            {
              "href": "wiki:Thermodynamic free energy"
            }
          ]
        },
        "exergonic": {
          "text": "A reaction that releases usable energy, and so can proceed on its own.",
          "links": [
            {
              "href": "wiki:Exergonic reaction"
            }
          ]
        },
        "endergonic": {
          "text": "A reaction that needs an input of usable energy, and has to be paid for by one that releases it.",
          "links": [
            {
              "href": "wiki:Endergonic reaction"
            }
          ]
        }
      },
      "info": {
        "text": "Two rules constrain everything alive: the total never changes, and the useful fraction always shrinks.",
        "links": [
          {
            "href": "wiki:Laws of thermodynamics"
          }
        ]
      }
    },
    {
      "id": "matter-returns",
      "name": "Why matter comes back",
      "color": "blue",
      "fact": "The atoms that carried the energy are not used up, and the same ones cycle through living things indefinitely.",
      "terms": [
        "carbon cycle",
        "biogeochemical cycle",
        "open system"
      ],
      "seeds": [
        "carbon cycle",
        "biogeochemical cycle"
      ],
      "termInfo": {
        "carbon cycle": {
          "text": "The route carbon atoms take through air, living things, soil and rock, arriving back where they began.",
          "links": [
            {
              "href": "wiki:Carbon cycle"
            }
          ]
        },
        "biogeochemical cycle": {
          "text": "Any such route by which an element moves through the living and non-living parts of the Earth and returns.",
          "links": [
            {
              "href": "wiki:Biogeochemical cycle"
            }
          ]
        },
        "open system": {
          "text": "Something that exchanges both energy and matter with its surroundings instead of being sealed off from them.",
          "links": [
            {
              "href": "wiki:Open system (systems theory)"
            }
          ]
        }
      },
      "info": "Atoms are not consumed by being used. The same ones are borrowed, passed along, and returned, over and over."
    }
  ],
  "bridges": [
    {
      "id": "heat",
      "term": "heat",
      "clusters": [
        0,
        1
      ],
      "fact": "Every transfer sheds some energy as heat that cannot be gathered back, which is exactly why the atoms come round again and the energy does not.",
      "info": {
        "text": "Energy in its most dispersed form — the state that every other form eventually degrades into.",
        "links": [
          {
            "href": "wiki:Heat"
          }
        ]
      },
      "idealTerms": [
        "second law of thermodynamics",
        "biogeochemical cycle"
      ]
    }
  ],
  "lenses": [
    {
      "id": "which-way-a-reaction-runs",
      "prompt": "Which terms say whether a reaction can run by itself or has to be paid for by another?",
      "explanation": "These two are a matched pair describing direction: one releases usable energy and will proceed unaided, the other consumes it and only happens when something else supplies the difference. Coupling the two is how a cell builds anything at all. Free energy is excluded because it names the quantity being released or spent rather than the direction of the exchange, and entropy because it measures what has already been lost rather than what a reaction will do next.",
      "targets": [
        "exergonic",
        "endergonic"
      ]
    },
    {
      "id": "why-life-is-not-an-exception",
      "prompt": "Which term explains how a living thing can become more ordered without breaking the second law?",
      "explanation": "Because it is not sealed off. A living thing takes in energy and matter and passes both back out, so the order it builds inside is paid for by a larger disorder it creates outside, and the books balance across the boundary. Entropy is excluded on purpose: it measures the disorder but says nothing about how an organism is exempt, and taken alone it is what makes life look like a violation in the first place. One honest answer is the whole lens here.",
      "targets": [
        "open system"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "summary": "Why energy makes a one-way trip through living things while the atoms carrying it return again and again.",
    "content": {
      "mediaType": "text/markdown",
      "text": "Living things look, at first glance, like they break a rule. They build order, grow, repair themselves and hold their shape, all of which runs against the general tendency of things to come apart.\r\n\r\nThey do not break it. A living thing is not sealed off from its surroundings: it takes in energy and matter and gives both back. The order it keeps inside is paid for by a larger disorder it creates outside, and that bill is settled in heat.\r\n\r\nThat payment is why energy and matter behave so differently in the living world. Every transfer sheds a little energy in a form nothing can use again, so energy makes a one-way trip and must be resupplied from outside without end. The atoms are under no such constraint. A carbon atom in the air can be in a leaf, then an animal, then the soil, then the air again, indefinitely. Matter goes round; energy goes through."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude Code (Opus 5)",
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
      "puzzleId": "energy-flows-one-way",
      "puzzleRevision": "fnv1a32:5d74193b",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:first law of thermodynamics": {
          "x": 428.52,
          "y": 23,
          "pinned": false
        },
        "term:second law of thermodynamics": {
          "x": 421.89,
          "y": 244.12,
          "pinned": false
        },
        "term:entropy": {
          "x": 273.58,
          "y": 29.83,
          "pinned": false
        },
        "term:free energy": {
          "x": 553.35,
          "y": 135,
          "pinned": false
        },
        "term:exergonic": {
          "x": 589.65,
          "y": 30.15,
          "pinned": false
        },
        "term:endergonic": {
          "x": 301.4,
          "y": 127.48,
          "pinned": false
        },
        "term:carbon cycle": {
          "x": 59.8,
          "y": 379.09,
          "pinned": false
        },
        "term:biogeochemical cycle": {
          "x": 192.35,
          "y": 311.52,
          "pinned": false
        },
        "term:open system": {
          "x": 56.65,
          "y": 258.67,
          "pinned": false
        },
        "term:heat": {
          "x": 311.61,
          "y": 344.01,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1781.49,
        "score": 1781.4938194253298
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:11:51.205Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "energy-flows-one-way",
      "puzzleRevision": "fnv1a32:5d74193b",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 639.31,
          "y": 255.7,
          "pinned": false
        },
        "cluster:1": {
          "x": 320.69,
          "y": 380.3,
          "pinned": false
        }
      },
      "bridges": {
        "term:heat": {
          "x": 424.85,
          "y": 262.85,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "first law of thermodynamics",
          "second law of thermodynamics",
          "entropy",
          "free energy",
          "exergonic",
          "endergonic"
        ],
        "cluster:1": [
          "carbon cycle",
          "biogeochemical cycle",
          "open system"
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
        "totalLength": 78.4876523207551
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:11:53.596Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "energy-flows-one-way",
      "puzzleRevision": "fnv1a32:5d74193b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:first law of thermodynamics": {
          "x": 642.57,
          "y": 43.56
        },
        "term:second law of thermodynamics": {
          "x": 524.29,
          "y": 291.66
        },
        "term:entropy": {
          "x": 800.9,
          "y": 27.85
        },
        "term:free energy": {
          "x": 826.31,
          "y": 133.53
        },
        "term:exergonic": {
          "x": 852.66,
          "y": 245.48
        },
        "term:endergonic": {
          "x": 797.96,
          "y": 343.12
        },
        "term:carbon cycle": {
          "x": 556.96,
          "y": 598
        },
        "term:biogeochemical cycle": {
          "x": 630.75,
          "y": 464.85
        },
        "term:open system": {
          "x": 348.94,
          "y": 598
        },
        "term:heat": {
          "x": 668.32,
          "y": 343.06
        },
        "cluster:0": {
          "x": 713.66,
          "y": 227.16
        },
        "cluster:1": {
          "x": 450.68,
          "y": 484.43
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T02:11:55.852Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T02:11:48.815Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
