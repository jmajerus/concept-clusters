// Generated from content/puzzles/reading-a-painting.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "reading-a-painting",
  "title": "Reading a painting",
  "category": "humanities",
  "info": {
    "text": "Visual analysis asks how a painting's elements and composition guide attention, and how its historical setting shapes what those choices may mean.",
    "links": [
      {
        "href": "wiki:Art history"
      }
    ],
    "citations": [
      {
        "title": "A Degree in a Book: Art History",
        "author": "Finlay, John",
        "publisher": "Arcturus Publishing",
        "year": "2023",
        "pages": "18–20"
      },
      {
        "title": "Las Meninas",
        "author": "Museo Nacional del Prado",
        "url": "https://content.cdnprado.net/doclinks/pdf/aprende/educacion/accesibles/guia_visual_museo-del-prado_en.pdf#page=37"
      }
    ]
  },
  "clusters": [
    {
      "id": "visual-elements",
      "name": "Visual elements",
      "color": "teal",
      "fact": "Line, color, light and shadow, and texture are basic visual resources through which a painting creates form, mood, emphasis, and surface.",
      "terms": [
        "line",
        "color",
        "light and shadow",
        "texture"
      ],
      "seeds": [
        "line",
        "color"
      ],
      "termInfo": {
        "line": {
          "text": "An actual or implied path that can define edges, suggest movement, divide space, or direct the viewer's eye.",
          "links": [
            {
              "href": "wiki:Line (graphics)"
            }
          ]
        },
        "color": {
          "text": "Hue, value, and intensity used to distinguish forms, create contrasts, establish mood, or carry associations.",
          "links": [
            {
              "href": "wiki:Color theory"
            }
          ]
        },
        "light and shadow": {
          "text": "Variations in brightness that model form, create depth, establish atmosphere, or emphasize selected areas.",
          "links": [
            {
              "href": "wiki:Chiaroscuro"
            }
          ]
        },
        "texture": {
          "text": "The actual or depicted surface quality of a work, such as smoothness, roughness, thickness, or visible brushwork.",
          "links": [
            {
              "href": "wiki:Texture (visual arts)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Elements of art"
          }
        ]
      }
    },
    {
      "id": "composition",
      "name": "Composition",
      "color": "blue",
      "fact": "Composition organizes a painting's parts through focal points, balance, scale, and perspective, shaping the order in which viewers notice and relate them.",
      "terms": [
        "focal point",
        "balance",
        "scale",
        "perspective"
      ],
      "seeds": [
        "focal point",
        "perspective"
      ],
      "termInfo": {
        "focal point": {
          "text": "The area designed to attract attention first or most strongly within the composition.",
          "links": [
            {
              "href": "wiki:Composition (visual arts)"
            }
          ]
        },
        "balance": {
          "text": "The distribution of visual weight across a composition, whether symmetrical, asymmetrical, or deliberately unstable.",
          "links": [
            {
              "href": "wiki:Composition (visual arts)"
            }
          ]
        },
        "scale": {
          "text": "The relative size of figures, objects, and spaces, which can suggest depth, importance, intimacy, or monumentality.",
          "links": [
            {
              "href": "wiki:Scale (ratio)"
            }
          ]
        },
        "perspective": {
          "text": "A system for representing spatial depth and viewpoint on a flat surface.",
          "links": [
            {
              "href": "wiki:Perspective (graphical)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Composition (visual arts)"
          }
        ]
      }
    },
    {
      "id": "historical-setting",
      "name": "Historical setting",
      "color": "amber",
      "fact": "A painting's subject, intended audience, original location, and historical moment help explain why it was made and how its first viewers may have understood it.",
      "terms": [
        "subject",
        "intended audience",
        "original location",
        "historical moment"
      ],
      "seeds": [
        "subject",
        "historical moment"
      ],
      "termInfo": {
        "subject": {
          "text": "The person, event, story, place, or idea represented in the painting.",
          "links": [
            {
              "href": "wiki:Iconography"
            }
          ]
        },
        "intended audience": {
          "text": "The viewers for whom the work was made or displayed, whose expectations can shape its form and message.",
          "links": [
            {
              "href": "wiki:Audience"
            }
          ]
        },
        "original location": {
          "text": "The architectural, devotional, civic, domestic, or commercial setting for which the painting was first made or displayed.",
          "links": [
            {
              "href": "wiki:Art history"
            }
          ]
        },
        "historical moment": {
          "text": "The political, religious, economic, and cultural conditions present when the work was produced.",
          "links": [
            {
              "href": "wiki:Art history"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Art history"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "visual-hierarchy",
      "term": "visual hierarchy",
      "clusters": [
        0,
        1
      ],
      "fact": "Visual hierarchy uses contrasts in color, light, line, size, and placement to direct attention and establish an order of importance within the composition.",
      "info": {
        "text": "The perceived order of importance created when some visual elements stand out more strongly than others.",
        "links": [
          {
            "href": "wiki:Visual hierarchy"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "light and shadow",
        "focal point"
      ]
    },
    {
      "id": "iconography",
      "term": "iconography",
      "clusters": [
        0,
        2
      ],
      "fact": "Iconography interprets depicted subjects, attributes, gestures, and symbols by comparing visible details with the cultural traditions and historical setting that made them meaningful.",
      "info": {
        "text": "The identification and interpretation of subjects, symbols, and conventional details in images.",
        "links": [
          {
            "href": "wiki:Iconography"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        null,
        "subject"
      ]
    },
    {
      "id": "patronage",
      "term": "patronage",
      "clusters": [
        1,
        2
      ],
      "fact": "Patronage can shape a painting's scale, format, subject, audience, and original location because commissioners often influence what is made and where it will be seen.",
      "info": {
        "text": "Support or commissioning provided by a person or institution that enables and may influence the production of art.",
        "links": [
          {
            "href": "wiki:Patronage"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "scale",
        "original location"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Continue from visual analysis into textual interpretation and symbolic traditions."
    },
    "entries": [
      {
        "id": "interpreting-a-text",
        "reason": "Compare visual analysis with the way close reading builds an interpretation from details in a text.",
        "via": [
          "interpretation",
          "evidence"
        ]
      },
      {
        "id": "myth-ritual-and-symbol",
        "reason": "Follow symbolic images into the myths, rituals, and traditions that can give them cultural meaning.",
        "via": [
          "iconography",
          "sacred image"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "From looking to interpretation",
    "summary": "See how composition and historical context work together in Velázquez’s Las Meninas.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "In Diego Velázquez’s *Las Meninas*, light falls on the young Infanta Margarita near the center of the painting. A small mirror on the back wall reflects the king and queen. The brightness and placement of the child draw the eye quickly, while the much smaller reflection carries enormous social weight. This tension opens a question about what makes someone central to a painting.\n\n**Visual elements** include line, color, light and shadow, and texture. You can notice them before deciding what they mean. **Composition** concerns how those elements work together. A **focal point** draws attention, **balance** describes how areas of visual weight relate, and **scale** gives a sense of relative size. Lines receding through the room establish **perspective**, making the doorway and mirror appear distant. These choices create a **visual hierarchy**, an order in which details come forward or take on importance.\n\n**Iconography** identifies subjects by connecting visible details with a tradition. Costume, gestures, and attendants help a viewer read court rank. Details whose meaning would have been familiar in one setting may need historical explanation in another. **Patronage**, or support by someone who commissions or sustains the work, helps explain why a court artist made a painting on this scale and for whom it could be seen. The work’s setting in the Spanish royal palace gives its arrangement of painter, attendants, and royalty a significance that a description of light and color alone cannot supply.\n\nA good interpretation brings those kinds of evidence together. The reflected monarchs belong to the social center of the scene even as the composition gives the child the clearest light."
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
      "puzzleId": "reading-a-painting",
      "puzzleRevision": "fnv1a32:3f67f4d7",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:line": {
          "x": 566.05,
          "y": 284.5,
          "pinned": false
        },
        "term:color": {
          "x": 595.92,
          "y": 214.24,
          "pinned": false
        },
        "term:light and shadow": {
          "x": 476.13,
          "y": 349.56,
          "pinned": false
        },
        "term:texture": {
          "x": 595.95,
          "y": 361.54,
          "pinned": false
        },
        "term:focal point": {
          "x": 202.97,
          "y": 333.66,
          "pinned": false
        },
        "term:balance": {
          "x": 119.73,
          "y": 397.17,
          "pinned": false
        },
        "term:scale": {
          "x": 172.56,
          "y": 240.07,
          "pinned": false
        },
        "term:perspective": {
          "x": 91.79,
          "y": 296.27,
          "pinned": false
        },
        "term:subject": {
          "x": 401.54,
          "y": 176.61,
          "pinned": false
        },
        "term:intended audience": {
          "x": 482.17,
          "y": 82.94,
          "pinned": false
        },
        "term:original location": {
          "x": 289.27,
          "y": 228.28,
          "pinned": false
        },
        "term:historical moment": {
          "x": 327.16,
          "y": 77.89,
          "pinned": false
        },
        "term:visual hierarchy": {
          "x": 329.49,
          "y": 374.82,
          "pinned": false
        },
        "term:iconography": {
          "x": 497.6,
          "y": 218.26,
          "pinned": false
        },
        "term:patronage": {
          "x": 188.83,
          "y": 145.91,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1985.67,
        "score": 1985.6674355721304
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:04.339Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "reading-a-painting",
      "puzzleRevision": "fnv1a32:3f67f4d7",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 254.47,
          "y": 375.59,
          "pinned": false
        },
        "cluster:1": {
          "x": 705.53,
          "y": 375.59,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 202.83,
          "pinned": false
        }
      },
      "bridges": {
        "term:visual hierarchy": {
          "x": 480,
          "y": 375.59,
          "pinned": false
        },
        "term:iconography": {
          "x": 293.7,
          "y": 215.67,
          "pinned": false
        },
        "term:patronage": {
          "x": 666.3,
          "y": 215.67,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "line",
          "color",
          "light and shadow",
          "texture"
        ],
        "cluster:1": [
          "focal point",
          "balance",
          "scale",
          "perspective"
        ],
        "cluster:2": [
          "subject",
          "intended audience",
          "original location",
          "historical moment"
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
        "totalLength": 413.9303038714222
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:06.195Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "reading-a-painting",
      "puzzleRevision": "fnv1a32:3f67f4d7",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:line": {
          "x": 793.71,
          "y": 375.96
        },
        "term:color": {
          "x": 779.6,
          "y": 483.02
        },
        "term:light and shadow": {
          "x": 674.19,
          "y": 275.66
        },
        "term:texture": {
          "x": 693.88,
          "y": 548.75
        },
        "term:focal point": {
          "x": 559.94,
          "y": 185.22
        },
        "term:balance": {
          "x": 398.23,
          "y": 22
        },
        "term:scale": {
          "x": 366.71,
          "y": 163.92
        },
        "term:perspective": {
          "x": 563.54,
          "y": 22
        },
        "term:subject": {
          "x": 417.81,
          "y": 377.03
        },
        "term:intended audience": {
          "x": 199.41,
          "y": 564.51
        },
        "term:original location": {
          "x": 332.31,
          "y": 280.25
        },
        "term:historical moment": {
          "x": 142.76,
          "y": 415.79
        },
        "term:visual hierarchy": {
          "x": 527.52,
          "y": 318.38
        },
        "term:iconography": {
          "x": 496.63,
          "y": 451.89
        },
        "term:patronage": {
          "x": 448.68,
          "y": 214.12
        },
        "cluster:0": {
          "x": 656.37,
          "y": 424.31
        },
        "cluster:1": {
          "x": 472.12,
          "y": 101.54
        },
        "cluster:2": {
          "x": 303.22,
          "y": 439.85
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:29:08.299Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:29:02.478Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
