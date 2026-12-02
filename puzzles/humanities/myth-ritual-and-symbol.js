// Generated from content/puzzles/myth-ritual-and-symbol.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "myth-ritual-and-symbol",
  "title": "Myth, ritual, and symbol",
  "category": "humanities",
  "info": {
    "text": "Myths, rituals, and symbols are distinct cultural forms that often interact, carrying inherited meanings through narrative, performance, objects, images, and places.",
    "links": [
      {
        "href": "wiki:Myth and ritual"
      }
    ],
    "citations": [
      {
        "title": "Myth and Religious Doctrine",
        "author": "OpenStax",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/introduction-anthropology/pages/13-3-myth-and-religious-doctrine"
      },
      {
        "title": "Rituals of Transition and Conformity",
        "author": "OpenStax",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/introduction-anthropology/pages/13-4-rituals-of-transition-and-conformity"
      }
    ]
  },
  "clusters": [
    {
      "id": "mythic-narratives",
      "name": "Mythic narratives",
      "color": "teal",
      "fact": "Myths can narrate origins, overwhelming disasters, culture-shaping deeds, and boundary-crossing tricksters, although each tradition gives these patterns its own meanings.",
      "terms": [
        "creation account",
        "flood story",
        "culture hero",
        "trickster figure"
      ],
      "seeds": [
        "creation account",
        "trickster figure"
      ],
      "termInfo": {
        "creation account": {
          "text": "A sacred or traditional narrative about the origin of the world, a people, an institution, or a central feature of life.",
          "links": [
            {
              "href": "wiki:Creation myth"
            }
          ]
        },
        "flood story": {
          "text": "A narrative in which a catastrophic flood destroys or transforms an earlier world, often followed by survival, renewal, or a new social order.",
          "links": [
            {
              "href": "wiki:Flood myth"
            }
          ]
        },
        "culture hero": {
          "text": "A mythic figure credited with giving people important practices, institutions, technologies, or forms of knowledge.",
          "links": [
            {
              "href": "wiki:Culture hero"
            }
          ]
        },
        "trickster figure": {
          "text": "A boundary-crossing character whose cleverness, rule-breaking, or reversals expose limits and create unexpected change.",
          "links": [
            {
              "href": "wiki:Trickster"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Myth"
          }
        ]
      }
    },
    {
      "id": "ritual-practices",
      "name": "Ritual practices",
      "color": "blue",
      "fact": "Initiation rites, seasonal festivals, pilgrimages, and offerings organize significant actions in time and space, often linking individuals with a community and its traditions.",
      "terms": [
        "initiation rite",
        "seasonal festival",
        "pilgrimage",
        "offering"
      ],
      "seeds": [
        "initiation rite",
        "pilgrimage"
      ],
      "termInfo": {
        "initiation rite": {
          "text": "A ceremony marking entry into a group, status, role, or new stage of life.",
          "links": [
            {
              "href": "wiki:Rite of passage"
            }
          ]
        },
        "seasonal festival": {
          "text": "A recurring communal observance tied to a season, agricultural cycle, sacred calendar, or remembered event.",
          "links": [
            {
              "href": "wiki:Festival"
            }
          ]
        },
        "pilgrimage": {
          "text": "A journey to a place regarded as sacred or spiritually significant.",
          "links": [
            {
              "href": "wiki:Pilgrimage"
            }
          ]
        },
        "offering": {
          "text": "A gift, substance, object, or act presented in a religious or ceremonial setting.",
          "links": [
            {
              "href": "wiki:Votive offering"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Ritual"
          }
        ]
      }
    },
    {
      "id": "symbolic-forms",
      "name": "Symbolic forms",
      "color": "amber",
      "fact": "Objects, images, places, and gestures can carry meanings that exceed their practical use, making shared values, identities, or sacred realities perceptible.",
      "terms": [
        "sacred object",
        "sacred image",
        "sacred place",
        "ritual gesture"
      ],
      "seeds": [
        "sacred image",
        "sacred place"
      ],
      "termInfo": {
        "sacred object": {
          "text": "An object treated as holy, consecrated, powerful, or closely associated with a sacred person, event, or practice.",
          "links": [
            {
              "href": "wiki:Sacred"
            }
          ]
        },
        "sacred image": {
          "text": "A visual representation used to depict, recall, or mediate a sacred being, event, teaching, or presence.",
          "links": [
            {
              "href": "wiki:Religious image"
            }
          ]
        },
        "sacred place": {
          "text": "A natural or built location regarded as holy and often associated with worship, pilgrimage, memory, or restricted conduct.",
          "links": [
            {
              "href": "wiki:Sacred space"
            }
          ]
        },
        "ritual gesture": {
          "text": "A prescribed movement or bodily action whose shared meaning is established within a ceremonial tradition.",
          "links": [
            {
              "href": "wiki:Gesture"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Symbol"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "ritual-reenactment",
      "term": "ritual reenactment",
      "clusters": [
        0,
        1
      ],
      "fact": "A ritual can reenact or commemorate a mythic episode, turning an inherited narrative into a shared performance that carries it into a new generation.",
      "info": {
        "text": "The ceremonial performance or commemoration of actions associated with a traditional narrative or sacred event.",
        "links": [
          {
            "href": "wiki:Myth and ritual"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        null,
        "seasonal festival"
      ]
    },
    {
      "id": "sacred-meaning",
      "term": "sacred meaning",
      "clusters": [
        1,
        2
      ],
      "fact": "Sacred meaning links ritual and symbol: ceremonies give objects, images, places, and gestures a setting in which communities recognize more than their ordinary use.",
      "info": {
        "text": "Meaning associated with what a community regards as holy, set apart, or connected with ultimate significance.",
        "links": [
          {
            "href": "wiki:Sacred"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "offering",
        "sacred object"
      ]
    },
    {
      "id": "tradition",
      "term": "tradition",
      "clusters": [
        0,
        2
      ],
      "fact": "Tradition transmits myths and symbolic forms across generations, often preserving recognizable patterns while adapting their expression to new settings.",
      "info": {
        "text": "Inherited beliefs, practices, stories, and forms passed among members of a community over time.",
        "links": [
          {
            "href": "wiki:Tradition"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "culture hero",
        "sacred image"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Follow symbolic traditions into visual art and the societies that preserved them."
    },
    "entries": [
      {
        "id": "reading-a-painting",
        "reason": "Use visual analysis and iconography to examine how inherited symbols appear in works of art.",
        "via": [
          "iconography",
          "sacred image"
        ]
      },
      {
        "id": "ancient-civilizations",
        "reason": "Place mythic narratives and ritual practices within the institutions and material cultures of ancient societies.",
        "via": [
          "myth",
          "ritual",
          "tradition"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Stories told, actions repeated, meanings carried",
    "summary": "See how a narrative, a ritual action, and a symbol can carry related meanings in different ways.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A community may tell a story about how an ancestor first reached a place, return there each year, and leave an offering. The story, the repeated journey, and the object left behind carry meaning through different means.\n\nA **myth** is a culturally significant narrative that can make origins, relationships, or a community’s place in the world intelligible. In this sense, calling something a myth identifies the work the story does for a tradition. A creation account describes beginnings. A flood story might explore destruction and renewal. A **culture hero** brings a practice or resource to a community, while a **trickster** crosses boundaries and tests expectations. Similar plots may have very different meanings to their tellers.\n\nA **ritual** gives shared meaning to patterned action. An initiation rite marks a change in social status, and a **pilgrimage** makes a journey to a significant place into a practice of devotion, obligation, or remembrance. Through **ritual reenactment**, participants can give an inherited episode a present form. Some rites carry meaning through their own history and practice, without reenacting a story.\n\nA **symbol** lets a gesture, object, image, or place convey meanings beyond its practical use. An offering may express gratitude, obligation, or a relationship that participants understand as sacred. Its meaning depends on who offers it, where, and under what tradition. As people hand down a practice, they may retain a recognizable story or gesture while adjusting its form to changed circumstances."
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
      "puzzleId": "myth-ritual-and-symbol",
      "puzzleRevision": "fnv1a32:d4b81d61",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:creation account": {
          "x": 231.41,
          "y": 201.57,
          "pinned": false
        },
        "term:flood story": {
          "x": 192.2,
          "y": 74.42,
          "pinned": false
        },
        "term:culture hero": {
          "x": 366.91,
          "y": 215.21,
          "pinned": false
        },
        "term:trickster figure": {
          "x": 324.77,
          "y": 85.7,
          "pinned": false
        },
        "term:initiation rite": {
          "x": 209.03,
          "y": 435.51,
          "pinned": false
        },
        "term:seasonal festival": {
          "x": 126.63,
          "y": 311.61,
          "pinned": false
        },
        "term:pilgrimage": {
          "x": 82.28,
          "y": 437,
          "pinned": false
        },
        "term:offering": {
          "x": 252.83,
          "y": 323.3,
          "pinned": false
        },
        "term:sacred object": {
          "x": 469.38,
          "y": 349.54,
          "pinned": false
        },
        "term:sacred image": {
          "x": 579.88,
          "y": 287.43,
          "pinned": false
        },
        "term:sacred place": {
          "x": 580.2,
          "y": 411.03,
          "pinned": false
        },
        "term:ritual gesture": {
          "x": 573.9,
          "y": 157.67,
          "pinned": false
        },
        "term:ritual reenactment": {
          "x": 82.05,
          "y": 159.77,
          "pinned": false
        },
        "term:sacred meaning": {
          "x": 344.76,
          "y": 396.16,
          "pinned": false
        },
        "term:tradition": {
          "x": 479.7,
          "y": 232.7,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2385.47,
        "score": 2385.4734366650973
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:36.685Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "myth-ritual-and-symbol",
      "puzzleRevision": "fnv1a32:d4b81d61",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 436.05,
          "pinned": false
        },
        "cluster:1": {
          "x": 694.79,
          "y": 258.97,
          "pinned": false
        },
        "cluster:2": {
          "x": 265.21,
          "y": 258.97,
          "pinned": false
        }
      },
      "bridges": {
        "term:ritual reenactment": {
          "x": 683.56,
          "y": 443.68,
          "pinned": false
        },
        "term:sacred meaning": {
          "x": 480,
          "y": 258.97,
          "pinned": false
        },
        "term:tradition": {
          "x": 299.07,
          "y": 421.05,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "creation account",
          "flood story",
          "culture hero",
          "trickster figure"
        ],
        "cluster:1": [
          "initiation rite",
          "seasonal festival",
          "pilgrimage",
          "offering"
        ],
        "cluster:2": [
          "sacred object",
          "sacred image",
          "sacred place",
          "ritual gesture"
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
        "totalLength": 414.68371448260984
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:39.828Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "myth-ritual-and-symbol",
      "puzzleRevision": "fnv1a32:d4b81d61",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:creation account": {
          "x": 281.32,
          "y": 580.58
        },
        "term:flood story": {
          "x": 165.4,
          "y": 507.42
        },
        "term:culture hero": {
          "x": 420.87,
          "y": 442.22
        },
        "term:trickster figure": {
          "x": 130.76,
          "y": 374.85
        },
        "term:initiation rite": {
          "x": 195.28,
          "y": 103.7
        },
        "term:seasonal festival": {
          "x": 227.99,
          "y": 252.96
        },
        "term:pilgrimage": {
          "x": 296.78,
          "y": 22
        },
        "term:offering": {
          "x": 467.25,
          "y": 120.75
        },
        "term:sacred object": {
          "x": 621.94,
          "y": 320.53
        },
        "term:sacred image": {
          "x": 545.15,
          "y": 471
        },
        "term:sacred place": {
          "x": 809.25,
          "y": 427.11
        },
        "term:ritual gesture": {
          "x": 766.19,
          "y": 553.95
        },
        "term:ritual reenactment": {
          "x": 383.07,
          "y": 300.71
        },
        "term:sacred meaning": {
          "x": 518.74,
          "y": 230.48
        },
        "term:tradition": {
          "x": 506.97,
          "y": 359.23
        },
        "cluster:0": {
          "x": 278.52,
          "y": 424.69
        },
        "cluster:1": {
          "x": 342.38,
          "y": 146.94
        },
        "cluster:2": {
          "x": 676.68,
          "y": 446.04
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:29:42.876Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:29:34.018Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
