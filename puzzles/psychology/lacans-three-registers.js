// Generated from content/puzzles/lacans-three-registers.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "lacans-three-registers",
  "title": "Lacan's three registers",
  "category": "psychology",
  "categories": [
    "psychology",
    "philosophy"
  ],
  "subcategories": {
    "psychology": "psychoanalysis"
  },
  "info": {
    "text": "How Lacanian thought relates image, language, and what resists symbolization.",
    "links": [
      {
        "href": "wiki:Jacques Lacan"
      }
    ],
    "citations": [
      {
        "title": "Lacan: A Beginner’s Guide",
        "author": "Bailly, Lionel",
        "publisher": "Oneworld Publications",
        "year": "2012",
        "pages": "Chapters 4–6",
        "url": "https://www.simonandschuster.com.au/books/Lacan/Lionel-Bailly/Beginners-Guides/9781780741628"
      },
      {
        "title": "Jacques Lacan",
        "author": "Johnston, Adrian",
        "publisher": "Stanford Encyclopedia of Philosophy",
        "pages": "Section 2.1",
        "url": "https://plato.stanford.edu/entries/lacan/"
      }
    ]
  },
  "clusters": [
    {
      "id": "the-imaginary",
      "name": "The Imaginary",
      "color": "teal",
      "fact": "The Imaginary organizes the ego through images and identifications that promise unity while also producing alienation and rivalry.",
      "terms": [
        "mirror stage",
        "specular image",
        "ideal ego",
        "bodily unity",
        "rivalry"
      ],
      "seeds": [
        "mirror stage",
        "ideal ego"
      ],
      "termInfo": {
        "mirror stage": {
          "text": "The moment an infant recognizes its reflection as one coordinated whole, forming an idealized body-image ahead of its actual motor control.",
          "links": [
            {
              "href": "wiki:Mirror stage"
            }
          ]
        },
        "specular image": {
          "text": "The reflected image — in a mirror, or in another person — that gives an infant its first sense of a unified self, the raw material imaginary identification is built from.",
          "links": [
            {
              "href": "wiki:The Imaginary (psychoanalysis)"
            }
          ]
        },
        "ideal ego": {
          "text": "The idealized self-image formed through imaginary identification: who I picture myself to be, based on that first unified reflection.",
          "links": [
            {
              "href": "wiki:The Imaginary (psychoanalysis)"
            }
          ]
        },
        "bodily unity": {
          "text": "The sense of the body as one coordinated whole — an achievement that arrives first as an image, well ahead of an infant's actual motor control.",
          "links": [
            {
              "href": "wiki:Body image"
            }
          ]
        },
        "rivalry": {
          "text": "The aggressive edge built into imaginary identification: an identifying image is both 'me' and a separate other, making it a rival as much as a self.",
          "links": [
            {
              "href": "wiki:The Imaginary (psychoanalysis)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:The Imaginary (psychoanalysis)"
          }
        ]
      }
    },
    {
      "id": "the-symbolic",
      "name": "The Symbolic",
      "color": "blue",
      "fact": "The Symbolic is the order of language, law, and social structure in which signifiers position the speaking subject.",
      "terms": [
        "signifier",
        "big Other",
        "symbolic law",
        "ego ideal",
        "Name-of-the-Father"
      ],
      "seeds": [
        "signifier",
        "big Other"
      ],
      "termInfo": {
        "signifier": {
          "text": "A word, sound, or mark that stands for a concept through its relation to other signifiers, not by a direct link to the thing itself — the basic unit the Symbolic order is built from.",
          "links": [
            {
              "href": "wiki:Signified and signifier"
            }
          ]
        },
        "big Other": {
          "text": "The structure of language and social convention itself, related to as though it were a single entity the subject speaks to and is judged by — not any actual person.",
          "links": [
            {
              "href": "wiki:Big Other"
            }
          ]
        },
        "symbolic law": {
          "text": "The rules and prohibitions, encoded in language and social convention, that fix a subject's place among others.",
          "links": [
            {
              "href": "wiki:The Symbolic"
            }
          ]
        },
        "ego ideal": {
          "text": "The symbolic position from which a subject imagines being watched and judged — who I feel I should be, defined by language and approval rather than by my own reflection.",
          "links": [
            {
              "href": "wiki:Ego ideal"
            }
          ]
        },
        "Name-of-the-Father": {
          "text": "Lacan's term for the paternal function that enforces symbolic law and separates the child from imaginary fusion with the mother, opening the way into language.",
          "links": [
            {
              "href": "wiki:Name of the Father"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:The Symbolic"
          }
        ]
      }
    },
    {
      "id": "the-real",
      "name": "The Real",
      "color": "amber",
      "fact": "The Real names what cannot be fully absorbed into image or language, appearing as impossibility, rupture, contingency, and excessive enjoyment.",
      "terms": [
        "impossibility",
        "resistance to symbolization",
        "jouissance",
        "traumatic encounter",
        "contingency"
      ],
      "seeds": [
        "impossibility",
        "jouissance"
      ],
      "termInfo": {
        "impossibility": {
          "text": "Lacan's own shorthand for the Real: what can never be fully captured in language or pictured as a coherent image.",
          "links": [
            {
              "href": "wiki:The Real"
            }
          ]
        },
        "resistance to symbolization": {
          "text": "Whatever a chain of signifiers fails to capture — the leftover that language can circle around but never fully absorb.",
          "links": [
            {
              "href": "wiki:The Real"
            }
          ]
        },
        "jouissance": {
          "text": "A notoriously hard-to-translate term, often left in French: an excess of satisfaction beyond ordinary pleasure, closely tied to the Real. Its precise sense shifted across Lacan's own seminars — no single line does it justice.",
          "links": [
            {
              "href": "wiki:Jouissance"
            }
          ]
        },
        "traumatic encounter": {
          "text": "A sudden rupture where the Real breaks through — an event that expectation and habit hadn't prepared for.",
          "links": [
            {
              "href": "wiki:The Real"
            }
          ]
        },
        "contingency": {
          "text": "Something that happens by chance rather than necessity — one of the ways the Real shows up: not fate or meaning, but sheer accident.",
          "links": [
            {
              "href": "wiki:The Real"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:The Real"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "identification",
      "term": "identification",
      "clusters": [
        0,
        1
      ],
      "fact": "Imaginary identification forms the ego through an image and the ideal ego; Symbolic identification locates the subject through signifiers and the ego ideal.",
      "info": {
        "links": [
          {
            "href": "wiki:Identification (psychology)"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "ideal ego",
        "ego ideal"
      ]
    },
    {
      "id": "symbolization",
      "term": "symbolization",
      "clusters": [
        1,
        2
      ],
      "fact": "The Symbolic makes experience articulable through signifiers, while the Real marks the point where symbolization encounters impossibility.",
      "info": {
        "links": [
          {
            "href": "wiki:Jacques Lacan"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "signifier",
        "resistance to symbolization"
      ]
    },
    {
      "id": "the-body",
      "term": "the body",
      "clusters": [
        0,
        2
      ],
      "fact": "The Imaginary presents the body as a coherent image, while the Real appears in bodily jouissance and disruptions that exceed that image.",
      "info": {
        "links": [
          {
            "href": "wiki:Jacques Lacan"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "bodily unity",
        "jouissance"
      ]
    },
    {
      "id": "borromean-knot",
      "term": "Borromean knot",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "In Lacan's later topology, the three registers are linked like Borromean rings: severing any one releases the other two, so the relation belongs to the three-part structure rather than to any isolated pair.",
      "info": {
        "text": "A three-way bridge: the relation only exists as the joint organization of all three registers.",
        "links": [
          {
            "href": "wiki:Borromean rings"
          }
        ]
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Image, language, and what resists them",
    "summary": "Distinguish Lacan’s three registers and follow how they interact in an example.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine someone giving a speech. They picture themselves as poised, address an audience whose judgment matters to them, then find their voice catching in a way they cannot readily explain. Lacan’s three registers offer different questions about the same moment.\n\nThe **Imaginary** concerns images and identification. In Lacan’s account of the **mirror stage**, the child identifies with a visible image of bodily unity. The image can promise a coherence the child does not yet feel in their movements. Lacan calls the image of oneself as complete or admirable the **ideal ego**. Identification can also foster rivalry when another person seems to embody that image better.\n\nThe **Symbolic** concerns the language and social rules through which someone has a place as a speaking subject. A **signifier**, such as a name or title, takes meaning through its relations with other signs. The **big Other** names the broader order of language and expectations to which speech is addressed. The **ego ideal** is the point from which one imagines being judged. The **Name-of-the-Father**, in Lacan’s early account, names a function of symbolic law that introduces limits into desire and kinship.\n\nThe **Real** marks what resists being fully put into images or words. A bodily disturbance can illustrate such a limit when the speaker’s familiar story about themselves no longer explains what is happening. **Jouissance** describes an excessive satisfaction that can exceed ordinary pleasure and may be painful.\n\nIn Lacan’s later **Borromean knot**, three rings hold together even though no pair is linked on its own. Cutting one releases the other two. The image emphasizes how each register depends on its relation to the other two."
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
      "puzzleId": "lacans-three-registers",
      "puzzleRevision": "fnv1a32:cd68209b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:mirror stage": {
          "x": 661.93,
          "y": 320.29,
          "pinned": false
        },
        "term:specular image": {
          "x": 791.65,
          "y": 327.23,
          "pinned": false
        },
        "term:ideal ego": {
          "x": 680.85,
          "y": 207.73,
          "pinned": false
        },
        "term:bodily unity": {
          "x": 714.85,
          "y": 431.98,
          "pinned": false
        },
        "term:rivalry": {
          "x": 779.06,
          "y": 213.78,
          "pinned": false
        },
        "term:signifier": {
          "x": 488.02,
          "y": 148.64,
          "pinned": false
        },
        "term:big Other": {
          "x": 435.76,
          "y": 239.35,
          "pinned": false
        },
        "term:symbolic law": {
          "x": 512.21,
          "y": 37.09,
          "pinned": false
        },
        "term:ego ideal": {
          "x": 573.57,
          "y": 208.98,
          "pinned": false
        },
        "term:Name-of-the-Father": {
          "x": 375.57,
          "y": 77.53,
          "pinned": false
        },
        "term:impossibility": {
          "x": 507.78,
          "y": 475.34,
          "pinned": false
        },
        "term:resistance to symbolization": {
          "x": 360.77,
          "y": 382.28,
          "pinned": false
        },
        "term:jouissance": {
          "x": 619.93,
          "y": 519.25,
          "pinned": false
        },
        "term:traumatic encounter": {
          "x": 394.78,
          "y": 572.15,
          "pinned": false
        },
        "term:contingency": {
          "x": 535.29,
          "y": 595.83,
          "pinned": false
        },
        "term:identification": {
          "x": 625.94,
          "y": 100.51,
          "pinned": false
        },
        "term:symbolization": {
          "x": 321.51,
          "y": 212.77,
          "pinned": false
        },
        "term:the body": {
          "x": 605.06,
          "y": 415.61,
          "pinned": false
        },
        "term:Borromean knot": {
          "x": 526.57,
          "y": 319.88,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3165.13,
        "score": 3165.128826126632
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:40.393Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "lacans-three-registers",
      "puzzleRevision": "fnv1a32:cd68209b",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 558.07,
          "pinned": false
        },
        "cluster:1": {
          "x": 302.79,
          "y": 317.97,
          "pinned": false
        },
        "cluster:2": {
          "x": 747.21,
          "y": 317.97,
          "pinned": false
        }
      },
      "bridges": {
        "term:identification": {
          "x": 317.81,
          "y": 477.82,
          "pinned": false
        },
        "term:symbolization": {
          "x": 505.2,
          "y": 337.76,
          "pinned": false
        },
        "term:the body": {
          "x": 709.64,
          "y": 511.56,
          "pinned": false
        },
        "term:Borromean knot": {
          "x": 525,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "mirror stage",
          "specular image",
          "ideal ego",
          "bodily unity",
          "rivalry"
        ],
        "cluster:1": [
          "signifier",
          "big Other",
          "symbolic law",
          "ego ideal",
          "Name-of-the-Father"
        ],
        "cluster:2": [
          "impossibility",
          "resistance to symbolization",
          "jouissance",
          "traumatic encounter",
          "contingency"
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
        "totalLength": 545.3678395830138
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:42.677Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "lacans-three-registers",
      "puzzleRevision": "fnv1a32:cd68209b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:mirror stage": {
          "x": 490.9,
          "y": 46.85
        },
        "term:specular image": {
          "x": 419.74,
          "y": 165.98
        },
        "term:ideal ego": {
          "x": 611.52,
          "y": 28.4
        },
        "term:bodily unity": {
          "x": 355.75,
          "y": 286.63
        },
        "term:rivalry": {
          "x": 375.4,
          "y": 53.66
        },
        "term:signifier": {
          "x": 742.8,
          "y": 392.58
        },
        "term:big Other": {
          "x": 911.65,
          "y": 291.77
        },
        "term:symbolic law": {
          "x": 887.43,
          "y": 174.66
        },
        "term:ego ideal": {
          "x": 716.98,
          "y": 95.86
        },
        "term:Name-of-the-Father": {
          "x": 878.99,
          "y": 426.18
        },
        "term:impossibility": {
          "x": 303.67,
          "y": 553.22
        },
        "term:resistance to symbolization": {
          "x": 773.86,
          "y": 593.01
        },
        "term:jouissance": {
          "x": 369.05,
          "y": 442.15
        },
        "term:traumatic encounter": {
          "x": 452.03,
          "y": 597.45
        },
        "term:contingency": {
          "x": 601.91,
          "y": 588
        },
        "term:identification": {
          "x": 685.35,
          "y": 218.79
        },
        "term:symbolization": {
          "x": 644.83,
          "y": 464.83
        },
        "term:the body": {
          "x": 483.98,
          "y": 279.72
        },
        "term:Borromean knot": {
          "x": 597.69,
          "y": 332.32
        },
        "cluster:0": {
          "x": 557.69,
          "y": 162.41
        },
        "cluster:1": {
          "x": 800.7,
          "y": 290.13
        },
        "cluster:2": {
          "x": 512.3,
          "y": 467.68
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:29:45.050Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:29:38.463Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
