// Generated from content/puzzles/theories-of-the-sublime.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "theories-of-the-sublime",
  "title": "Theories of the sublime",
  "category": "literary-theory-poetics",
  "info": {
    "text": "Longinus treated the sublime as rhetorical height that transports a hearer beyond persuasion; Burke relocated it in terror and obscurity; Kant split it into mathematical and dynamical encounters in which reason outruns imagination.",
    "links": [
      {
        "href": "wiki:Sublime (philosophy)"
      },
      {
        "href": "https://plato.stanford.edu/entries/aesthetics-18th-british/",
        "label": "Stanford Encyclopedia: 18th Century British Aesthetics"
      }
    ],
    "citations": [
      {
        "title": "On the Sublime",
        "author": "Longinus",
        "year": "1st century",
        "url": "https://www.poetryfoundation.org/articles/69397/from-on-the-sublime"
      },
      {
        "title": "A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful",
        "author": "Edmund Burke",
        "year": "1757",
        "url": "https://en.wikisource.org/wiki/On_the_Sublime_and_Beautiful"
      },
      {
        "title": "Critique of Judgment",
        "author": "Immanuel Kant",
        "year": "1790",
        "url": "https://plato.stanford.edu/entries/kant-aesthetics/"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-longinian-elevation",
      "name": "Longinian elevation",
      "color": "teal",
      "fact": "Longinus treats the sublime as a height of language that transports the hearer beyond persuasion, produced chiefly by great conceptions and vehement passion, then by noble diction and dignified composition.",
      "terms": [
        "transport",
        "great conceptions",
        "vehement passion",
        "noble diction",
        "dignified composition",
        "amplification"
      ],
      "seeds": [
        "transport",
        "great conceptions"
      ],
      "termInfo": {
        "amplification": {
          "text": "Expansion of a subject through accumulating details. Longinus distinguishes it from sublimity: without height, amplification is a body without a soul.",
          "links": [
            {
              "href": "wiki:Amplification (rhetoric)"
            }
          ]
        },
        "dignified composition": {
          "text": "The fifth source: word arrangement and rhythm that bind the other sources into a single lofty movement.",
          "links": [
            {
              "href": "wiki:On the Sublime"
            }
          ]
        },
        "great conceptions": {
          "text": "The first and most powerful source of sublimity: a grandeur of thought without which stylistic art remains hollow.",
          "links": [
            {
              "href": "wiki:On the Sublime"
            }
          ]
        },
        "noble diction": {
          "text": "Elevated word choice, metaphor, and elaboration of language—one of the three sources Longinus treats as partly a product of art.",
          "links": [
            {
              "href": "wiki:Diction"
            }
          ]
        },
        "transport": {
          "text": "The sudden ekstasis Longinus contrasts with persuasion: elevated speech seizes the hearer at a blow rather than winning consent by argument.",
          "links": [
            {
              "href": "wiki:On the Sublime"
            }
          ]
        },
        "vehement passion": {
          "text": "Inspired emotion as the second source of elevation. Longinus insists it is not identical with sublimity: some passions are low, and some sublime passages have little passion.",
          "links": [
            {
              "href": "wiki:On the Sublime"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:On the Sublime"
          }
        ]
      }
    },
    {
      "id": "cluster-burkean-sublime",
      "name": "Burkean sublime",
      "color": "blue",
      "fact": "Burke locates the sublime in terror, sharpened by obscurity, privation, and vastness, and distinguishes the resulting delight from positive pleasure.",
      "terms": [
        "terror",
        "obscurity",
        "privation",
        "vastness",
        "delight"
      ],
      "seeds": [
        "terror",
        "obscurity"
      ],
      "termInfo": {
        "delight": {
          "text": "Burke's name for the mixed feeling of the sublime—a tranquillity tinged with terror—explicitly opposed to actual positive pleasure.",
          "links": [
            {
              "href": "wiki:A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful"
            }
          ]
        },
        "obscurity": {
          "text": "Not knowing the full extent of a threat. Burke argues that darkness, vague ideas, and unclear images intensify dread, whereas clearness tends toward the beautiful.",
          "links": [
            {
              "href": "wiki:A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful"
            }
          ]
        },
        "privation": {
          "text": "Absences Burke lists as terrible and therefore sublime: vacuity, darkness, solitude, and silence."
        },
        "terror": {
          "text": "The ruling passion of Burke's sublime: whatever is fitted to excite terror is a foundation of the sublime, provided pain or danger is not too near.",
          "links": [
            {
              "href": "wiki:A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful"
            }
          ]
        },
        "vastness": {
          "text": "Greatness of dimension as a cause of the sublime, distinct from boundlessness: huge but still finite magnitude.",
          "links": [
            {
              "href": "wiki:A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful"
          }
        ]
      }
    },
    {
      "id": "cluster-kantian-sublime",
      "name": "Kantian sublime",
      "color": "amber",
      "fact": "Kant splits the sublime into mathematical and dynamical modes in which imagination fails to present what reason can think, and the resulting negative pleasure discloses a supersensible vocation.",
      "terms": [
        "mathematical sublime",
        "dynamical sublime",
        "negative pleasure",
        "inadequacy of imagination",
        "supersensible vocation"
      ],
      "seeds": [
        "mathematical sublime",
        "dynamical sublime"
      ],
      "termInfo": {
        "dynamical sublime": {
          "text": "Nature judged as might that has no dominion over us: fearful power (storm, volcano, ocean) contemplated from a position of safety.",
          "links": [
            {
              "href": "wiki:Critique of Judgment"
            }
          ]
        },
        "inadequacy of imagination": {
          "text": "Imagination's failure to present as a sensible whole what reason thinks (infinity, might). That failure is the cognitive engine of Kant's sublime.",
          "links": [
            {
              "href": "wiki:Critique of Judgment"
            }
          ]
        },
        "mathematical sublime": {
          "text": "The aesthetic of absolute greatness: a magnitude so unbounded that imagination cannot comprehend it as a whole, while reason demands totality.",
          "links": [
            {
              "href": "wiki:Critique of Judgment"
            }
          ]
        },
        "negative pleasure": {
          "text": "Kant's description of sublime feeling: a pleasure that arises only through a momentary check or displeasure, unlike the straightforward pleasure of beauty.",
          "links": [
            {
              "href": "wiki:Critique of Judgment"
            }
          ]
        },
        "supersensible vocation": {
          "text": "The recovery: reason's capacity to think beyond sense reveals a vocation that is not nature's, so the mind feels itself superior to the overwhelming object.",
          "links": [
            {
              "href": "wiki:Critique of Judgment"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Critique of Judgment"
          },
          {
            "href": "https://plato.stanford.edu/entries/kant-aesthetics/"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-astonishment",
      "term": "astonishment",
      "clusters": [
        0,
        1
      ],
      "fact": "Longinus says elevated speech produces wonder and astonishment stronger than persuasion; Burke names astonishment the passion of the sublime at its height, a soul in which all motions are suspended with some degree of horror.",
      "info": {
        "text": "A sudden halt of ordinary mental motion, felt as wonder, awe, or horror rather than as argument or pleasure.",
        "links": [
          {
            "href": "wiki:Awe"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "transport",
        "terror"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "bridge-infinity",
      "term": "infinity",
      "clusters": [
        1,
        2
      ],
      "fact": "Burke treats infinity as filling the mind with delightful horror; Kant's mathematical sublime is the aesthetic of a magnitude imagination cannot comprehend as a totality.",
      "info": {
        "text": "Boundlessness of extent or number, as opposed to merely large but finite size.",
        "links": [
          {
            "href": "wiki:Infinity"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "vastness",
        "mathematical sublime"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-the-beautiful",
      "term": "the beautiful",
      "clusters": [
        1,
        2
      ],
      "fact": "Burke and Kant both define the sublime against the beautiful: sociable pleasure in the small, smooth, and bounded versus terror or formless magnitude.",
      "info": {
        "text": "The contrasting aesthetic category: form, bound, and pleasure rather than overwhelming magnitude or terror.",
        "links": [
          {
            "href": "wiki:Beauty"
          }
        ]
      },
      "relationKind": "contrast"
    }
  ],
  "lenses": [
    {
      "id": "longinian-sources",
      "prompt": "Which concepts are Longinus's sources of elevated language, rather than the effect it produces or a neighboring technique?",
      "explanation": "Great conceptions and vehement passion are the innate sources; noble diction and dignified composition are the artistic ones. Transport is the effect those sources produce, not a source. Amplification is a related technique Longinus distinguishes from sublimity itself: without height it is a body without a soul. Figures of thought, the missing third source, are not on the board.",
      "targets": [
        "great conceptions",
        "vehement passion",
        "noble diction",
        "dignified composition"
      ],
      "reasons": {
        "dignified composition": "The fifth source: arrangement and rhythm that bind the others into one lofty movement.",
        "great conceptions": "The first and most powerful source: grandeur of thought.",
        "noble diction": "An artistic source: elevated word choice, metaphor, and elaboration.",
        "vehement passion": "The second source: inspired emotion, which Longinus refuses to collapse into sublimity itself."
      }
    },
    {
      "id": "kantian-modes",
      "prompt": "Which two Kantian modes divide the sublime?",
      "explanation": "Kant divides the Analytic of the Sublime into these two modes: absolute greatness that imagination cannot totalize, and might that has no dominion over us. Negative pleasure, imaginative failure, and the supersensible vocation describe the feeling and the recovery, not the two kinds of encounter. Infinity belongs to the mathematical mode as a shared later term, not as one of Kant's two names.",
      "targets": [
        "mathematical sublime",
        "dynamical sublime"
      ],
      "reasons": {
        "dynamical sublime": "Nature as fearful might contemplated from safety.",
        "mathematical sublime": "Unbounded magnitude that imagination cannot comprehend as a whole."
      }
    },
    {
      "id": "mixed-feeling",
      "prompt": "Which terms name the distinctive feeling of the sublime—a transporting or mixed affective state—rather than the fear, objects, or recovery that surround it?",
      "explanation": "Transport is Longinus's seizure beyond persuasion; astonishment is the shared halt of mind; delight is Burke's tranquillity tinged with terror, explicitly not positive pleasure; negative pleasure is Kant's pleasure that arises only through a check. Terror is the ruling fear that produces Burke's feeling, not the mixed feeling itself. The beautiful is the contrasting pleasure. Supersensible vocation names a recovery, not the feeling.",
      "targets": [
        "transport",
        "astonishment",
        "delight",
        "negative pleasure"
      ],
      "reasons": {
        "astonishment": "The halt of ordinary mental motion that Longinus's translators and Burke both use for the sublime's highest pitch.",
        "delight": "Burke's mixed feeling: tranquillity tinged with terror, opposed to positive pleasure.",
        "negative pleasure": "Kant's pleasure that exists only through a momentary displeasure or check.",
        "transport": "Longinus's ekstasis: being seized rather than persuaded."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Classical poetics has more than one toolkit: Aristotle's plot machinery is not Longinus's account of elevation, and later aesthetics relocates the sublime outside rhetoric."
    },
    "entries": [
      {
        "id": "classical-narrative-architecture",
        "reason": "That puzzle maps tragic engines, epic openings, and hero arcs. This one asks how Longinus, Burke, and Kant each theorize a different kind of overwhelming—rhetorical height, terror, and the failure of imagination."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "One word, three theories",
    "summary": "The same word names a rhetorical seizure, a passion of terror, and a failure of imagination that reason survives.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "# One word, three theories\n\nWriters still reach for *sublime* when speech or landscape overwhelms. Literary theory inherited that word from three accounts that do not describe the same event.\n\n## Height of speech\n\nThe Greek treatise *On the Sublime* (*Peri Hypsous*), traditionally ascribed to Longinus, is a poetics of elevation. Great writing, on this view, does not merely persuade. It seizes. The sources of that height are partly innate—grandeur of thought, passion—and partly art: diction, arrangement, rhythm.\n\n## Terror, not polish\n\nEdmund Burke's 1757 *Enquiry* moved the problem out of rhetoric and into the passions. He insisted that the sublime and the beautiful had been confused, even by Longinus. For Burke, the sublime belongs with terror, darkness, and a mixed feeling he refused to call pleasure; the beautiful belongs with smoothness, smallness, and social affection.\n\n## Imagination fails, reason does not\n\nKant's *Critique of Judgment* (1790) split the sublime again. One mode is unbounded magnitude; the other is overwhelming might contemplated from safety. The feeling is mixed because imagination cannot present what reason can think—and that failure is supposed to disclose something about the mind, not only about the mountain or the storm.\n\nThis puzzle is about those three theories, not about collecting every later Romantic use of the word."
    },
    "links": [
      {
        "href": "https://www.poetryfoundation.org/articles/69397/from-on-the-sublime",
        "label": "Poetry Foundation: from On the Sublime"
      },
      {
        "href": "https://en.wikisource.org/wiki/On_the_Sublime_and_Beautiful",
        "label": "Wikisource: Burke, On the Sublime and Beautiful"
      },
      {
        "href": "https://plato.stanford.edu/entries/kant-aesthetics/",
        "label": "Stanford Encyclopedia: Kant's Aesthetics and Teleology"
      }
    ]
  },
  "provenance": {
    "collaboration": "humanPrimary",
    "contributors": [
      {
        "name": "Cursor"
      },
      {
        "name": "John Majerus",
        "kind": "human"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "theories-of-the-sublime",
      "puzzleRevision": "fnv1a32:024a857d",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:transport": {
          "x": 770.06,
          "y": 261.7,
          "pinned": false
        },
        "term:great conceptions": {
          "x": 864.35,
          "y": 172.37,
          "pinned": false
        },
        "term:vehement passion": {
          "x": 756.23,
          "y": 387.68,
          "pinned": false
        },
        "term:noble diction": {
          "x": 874.8,
          "y": 314.48,
          "pinned": false
        },
        "term:dignified composition": {
          "x": 700.34,
          "y": 137.43,
          "pinned": false
        },
        "term:amplification": {
          "x": 655.27,
          "y": 285.83,
          "pinned": false
        },
        "term:terror": {
          "x": 504,
          "y": 506.21,
          "pinned": false
        },
        "term:obscurity": {
          "x": 539.41,
          "y": 594.62,
          "pinned": false
        },
        "term:privation": {
          "x": 436.82,
          "y": 573.73,
          "pinned": false
        },
        "term:vastness": {
          "x": 510.74,
          "y": 414.36,
          "pinned": false
        },
        "term:delight": {
          "x": 592.75,
          "y": 511.94,
          "pinned": false
        },
        "term:mathematical sublime": {
          "x": 363.38,
          "y": 314.71,
          "pinned": false
        },
        "term:dynamical sublime": {
          "x": 264.53,
          "y": 446.25,
          "pinned": false
        },
        "term:negative pleasure": {
          "x": 302.51,
          "y": 161.83,
          "pinned": false
        },
        "term:inadequacy of imagination": {
          "x": 175.31,
          "y": 289.59,
          "pinned": false
        },
        "term:supersensible vocation": {
          "x": 473.07,
          "y": 171.63,
          "pinned": false
        },
        "term:astonishment": {
          "x": 621.56,
          "y": 408.01,
          "pinned": false
        },
        "term:infinity": {
          "x": 499.58,
          "y": 316.59,
          "pinned": false
        },
        "term:the beautiful": {
          "x": 406.32,
          "y": 460.47,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2950.08,
        "score": 2950.082238018331
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:42:16.394Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "theories-of-the-sublime",
      "puzzleRevision": "fnv1a32:024a857d",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 278.45,
          "y": 314.5,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 564.99,
          "pinned": false
        },
        "cluster:2": {
          "x": 771.55,
          "y": 314.5,
          "pinned": false
        }
      },
      "bridges": {
        "term:astonishment": {
          "x": 346.57,
          "y": 494.9,
          "pinned": false
        },
        "term:infinity": {
          "x": 685.04,
          "y": 476.52,
          "pinned": false
        },
        "term:the beautiful": {
          "x": 576.21,
          "y": 409.9,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "transport",
          "great conceptions",
          "vehement passion",
          "noble diction",
          "dignified composition",
          "amplification"
        ],
        "cluster:1": [
          "terror",
          "obscurity",
          "privation",
          "vastness",
          "delight"
        ],
        "cluster:2": [
          "mathematical sublime",
          "dynamical sublime",
          "negative pleasure",
          "inadequacy of imagination",
          "supersensible vocation"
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
        "totalLength": 309.2462197452912
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:42:19.250Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "theories-of-the-sublime",
      "puzzleRevision": "fnv1a32:024a857d",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:transport": {
          "x": 493.01,
          "y": 429.25
        },
        "term:great conceptions": {
          "x": 754.48,
          "y": 285.8
        },
        "term:vehement passion": {
          "x": 889.6,
          "y": 362.47
        },
        "term:noble diction": {
          "x": 772.19,
          "y": 443.16
        },
        "term:dignified composition": {
          "x": 737.59,
          "y": 598
        },
        "term:amplification": {
          "x": 589.46,
          "y": 540.36
        },
        "term:terror": {
          "x": 395.19,
          "y": 413.01
        },
        "term:obscurity": {
          "x": 263.39,
          "y": 565.71
        },
        "term:privation": {
          "x": 163.45,
          "y": 490.96
        },
        "term:vastness": {
          "x": 332.79,
          "y": 326.73
        },
        "term:delight": {
          "x": 165.98,
          "y": 376.03
        },
        "term:mathematical sublime": {
          "x": 359.34,
          "y": 189.17
        },
        "term:dynamical sublime": {
          "x": 217.83,
          "y": 44.56
        },
        "term:negative pleasure": {
          "x": 375.03,
          "y": 22
        },
        "term:inadequacy of imagination": {
          "x": 559.31,
          "y": 22
        },
        "term:supersensible vocation": {
          "x": 737.64,
          "y": 111.81
        },
        "term:astonishment": {
          "x": 417.08,
          "y": 519.42
        },
        "term:infinity": {
          "x": 246.26,
          "y": 272
        },
        "term:the beautiful": {
          "x": 450.35,
          "y": 315.82
        },
        "cluster:0": {
          "x": 628.06,
          "y": 392.5
        },
        "cluster:1": {
          "x": 280.05,
          "y": 439.26
        },
        "cluster:2": {
          "x": 521.51,
          "y": 195.03
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:42:22.055Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:42:13.538Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
