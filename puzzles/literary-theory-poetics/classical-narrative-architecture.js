// Generated from content/puzzles/classical-narrative-architecture.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "classical-narrative-architecture",
  "title": "Classical narrative architecture",
  "category": "literary-theory-poetics",
  "info": {
    "text": "Aristotelian dramatic mechanics, Homeric epic conventions, and monomythic hero arcs offer three durable ways of describing how classical narratives are built.",
    "links": [
      {
        "href": "wiki:Poetics (Aristotle)"
      },
      {
        "href": "https://plato.stanford.edu/entries/aristotle-rhetoric/",
        "label": "Stanford Encyclopedia: Aristotle's Rhetoric"
      },
      {
        "href": "http://www.perseus.tufts.edu/hopper/",
        "label": "Perseus Digital Library"
      }
    ],
    "citations": [
      {
        "title": "Poetics",
        "author": "Aristotle",
        "publisher": "Internet Classics Archive",
        "pages": "Chapters VI, VIII, XI, and XIII",
        "url": "https://classics.mit.edu/Aristotle/poetics.1.1.html"
      },
      {
        "title": "The Odyssey",
        "author": "Homer",
        "publisher": "Project Gutenberg, translated by Samuel Butler",
        "pages": "Books I–IV and XI",
        "url": "https://www.gutenberg.org/ebooks/1727"
      },
      {
        "title": "Studies in the Epic Technique of Oral Verse-Making: I. Homer and Homeric Style",
        "author": "Parry, Milman",
        "publisher": "Harvard Studies in Classical Philology",
        "year": "1930",
        "url": "https://chs.harvard.edu/curated-article/milman-parry-studies-in-the-epic-technique-of-oral-verse-making-i-homer-and-homeric-style/"
      },
      {
        "title": "The Hero with a Thousand Faces",
        "author": "Campbell, Joseph",
        "publisher": "New World Library",
        "year": "2008",
        "url": "https://www.jcf.org/learn/joseph-campbell-heros-journey"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-aristotelian-dramatic-poetics",
      "name": "Aristotelian dramatic poetics",
      "color": "teal",
      "fact": "Aristotle's Poetics treats tragedy as a unified imitation of an action that moves through recognition and reversal toward pity, fear, and emotional purgation.",
      "terms": [
        "anagnorisis",
        "catharsis",
        "hamartia",
        "peripeteia",
        "classical unities",
        "hubris"
      ],
      "seeds": [
        "anagnorisis",
        "catharsis"
      ],
      "termInfo": {
        "anagnorisis": {
          "text": "A critical discovery or recognition that changes what the protagonist understands about identity, situation, or past action.",
          "links": [
            {
              "href": "wiki:Anagnorisis"
            }
          ]
        },
        "catharsis": {
          "text": "The emotional purgation or clarification that tragedy is said to produce through pity and fear.",
          "links": [
            {
              "href": "wiki:Catharsis"
            }
          ]
        },
        "hamartia": {
          "text": "A tragic error or flaw in judgment that helps bring about the protagonist's downfall.",
          "links": [
            {
              "href": "wiki:Hamartia"
            }
          ]
        },
        "peripeteia": {
          "text": "A sudden reversal of the protagonist's fortunes within the plotted action.",
          "links": [
            {
              "href": "wiki:Peripeteia"
            }
          ]
        },
        "classical unities": {
          "text": "Later neoclassical constraints—often of action, time, and place—derived from readings of Aristotelian dramatic coherence.",
          "links": [
            {
              "href": "wiki:Classical unities"
            }
          ]
        },
        "hubris": {
          "text": "Excessive pride or defiance that oversteps human limits and invites catastrophic correction.",
          "links": [
            {
              "href": "wiki:Hubris"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Poetics (Aristotle)"
          }
        ]
      }
    },
    {
      "id": "cluster-homeric-epic-conventions",
      "name": "Homeric epic conventions",
      "color": "blue",
      "fact": "Classical epic uses elevated register, formulaic oral technique, and structural openings that place the audience inside a long heroic history already underway.",
      "terms": [
        "in medias res",
        "invocation of the Muse",
        "dactylic hexameter",
        "formulaic epithets",
        "Telemachy",
        "epic catalog"
      ],
      "seeds": [
        "in medias res",
        "invocation of the Muse"
      ],
      "termInfo": {
        "in medias res": {
          "text": "Beginning a narrative in the middle of the action rather than at chronological origin.",
          "links": [
            {
              "href": "wiki:In medias res"
            }
          ]
        },
        "invocation of the Muse": {
          "text": "An opening appeal to a Muse for memory, authority, and the telling of the tale.",
          "links": [
            {
              "href": "wiki:Invocation (poetry)"
            }
          ]
        },
        "dactylic hexameter": {
          "text": "The six-foot metrical line conventional to Greek and Latin epic verse.",
          "links": [
            {
              "href": "wiki:Dactylic hexameter"
            }
          ]
        },
        "formulaic epithets": {
          "text": "Repeated characterizing phrases that aid oral composition and recognition (for example, \"swift-footed Achilles\").",
          "links": [
            {
              "href": "wiki:Epithet"
            }
          ]
        },
        "Telemachy": {
          "text": "The early Odyssey books centered on Telemachus's search, which frame Odysseus's larger return.",
          "links": [
            {
              "href": "wiki:Telemachy"
            }
          ]
        },
        "epic catalog": {
          "text": "A formal list of warriors, ships, places, or peoples that expands the epic's world and authority.",
          "links": [
            {
              "href": "wiki:Catalogue of Ships"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Epic poetry"
          }
        ]
      }
    },
    {
      "id": "cluster-monomythic-archetypal-journey",
      "name": "Monomythic hero arc",
      "color": "amber",
      "fact": "Joseph Campbell's monomyth describes a recurring pattern in which a hero leaves the ordinary world, undergoes initiation, and returns transformed.",
      "terms": [
        "call to adventure",
        "crossing the threshold",
        "meeting with the mentor",
        "belly of the whale",
        "apotheosis",
        "ultimate boon"
      ],
      "seeds": [
        "call to adventure",
        "crossing the threshold"
      ],
      "termInfo": {
        "call to adventure": {
          "text": "The summons that draws the hero out of ordinary life toward a larger ordeal.",
          "links": [
            {
              "href": "wiki:Hero's journey"
            }
          ]
        },
        "crossing the threshold": {
          "text": "The passage from the familiar world into the zone of adventure and danger.",
          "links": [
            {
              "href": "wiki:Hero's journey"
            }
          ]
        },
        "meeting with the mentor": {
          "text": "An encounter that supplies guidance, tools, or courage for the journey ahead.",
          "links": [
            {
              "href": "wiki:Hero's journey"
            }
          ]
        },
        "belly of the whale": {
          "text": "A stage of enclosure or apparent annihilation from which the hero's transformation proceeds.",
          "links": [
            {
              "href": "wiki:Hero's journey"
            }
          ]
        },
        "apotheosis": {
          "text": "A climax of elevation or insight in which the hero attains a higher state of being or understanding.",
          "links": [
            {
              "href": "wiki:Apotheosis"
            }
          ]
        },
        "ultimate boon": {
          "text": "The decisive gift, knowledge, or prize won in the special world and brought back for others.",
          "links": [
            {
              "href": "wiki:Hero's journey"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Hero's journey"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-katabasis",
      "term": "katabasis",
      "clusters": [
        1,
        2
      ],
      "fact": "A descent to the underworld—such as Odysseus's or Aeneas's—is a central epic ordeal that also matches the monomyth's abyss of death and rebirth.",
      "info": {
        "text": "A narrative descent into the underworld or an equivalent realm of death and counsel.",
        "links": [
          {
            "href": "wiki:Katabasis"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "in medias res",
        "belly of the whale"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-dramatic-irony",
      "term": "dramatic irony",
      "clusters": [
        0,
        1
      ],
      "fact": "Audiences often know a divine fate or impending catastrophe before the tragic protagonist or epic hero does, so knowledge itself becomes part of the narrative design.",
      "info": {
        "text": "A gap between what the audience knows and what a character understands.",
        "links": [
          {
            "href": "wiki:Irony#Dramatic irony"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "anagnorisis",
        "invocation of the Muse"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "bridge-fatalistic-prophecy",
      "term": "fatalistic prophecy",
      "clusters": [
        0,
        2
      ],
      "fact": "Prophecy can both catalyze Aristotelian hamartia—as in Oedipus—and force a monomythic hero across the threshold into ordeal.",
      "info": {
        "text": "A foretelling that binds characters to a fate they struggle to escape or fulfill.",
        "links": [
          {
            "href": "wiki:Prophecy"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "hamartia",
        "call to adventure"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    }
  ],
  "lenses": [
    {
      "id": "tragic-engine",
      "prompt": "Which concepts belong to the usual Aristotelian machinery of tragic error, reversal, recognition, and audience effect?",
      "explanation": "Hamartia and hubris prepare the fall; peripeteia and anagnorisis turn the action; catharsis names the pity-and-fear effect on the audience. Classical unities belong more to later reception than to this core engine.",
      "targets": [
        "hamartia",
        "hubris",
        "peripeteia",
        "anagnorisis",
        "catharsis"
      ],
      "reasons": {
        "hamartia": "The tragic error or misjudgment through which disaster becomes intelligible.",
        "hubris": "Overreaching pride that helps invite catastrophic correction.",
        "peripeteia": "A sudden reversal of the protagonist's fortunes.",
        "anagnorisis": "A critical recognition that reinterprets identity or prior action.",
        "catharsis": "The clarifying emotional effect tragedy is said to produce in its audience."
      }
    },
    {
      "id": "epic-craft-and-framing",
      "prompt": "Which concepts are specifically about how a classical epic begins?",
      "explanation": "An invocation claims divine authority for the telling, and in medias res places the audience inside action already underway. Hexameter, epithets, catalogs, and the Telemachy belong to ongoing epic craft or to an Odyssey-specific subplot, not to that opening machinery. The work is the exclusion: this is no longer a recitation of the whole Homeric cluster.",
      "targets": [
        "invocation of the Muse",
        "in medias res"
      ],
      "reasons": {
        "invocation of the Muse": "Claims divine authority for memory and telling at the poem's start.",
        "in medias res": "Begins the poem in the midst of action already underway."
      }
    },
    {
      "id": "threshold-and-ordeal",
      "prompt": "Which concepts mark a summons into danger, a passage into ordeal, or a deepening of peril that can appear across tragic, epic, and monomythic storytelling?",
      "explanation": "Call, threshold, and the belly of the whale are monomyth stages of entry and ordeal; katabasis is the epic underworld intensifier of that same depth; prophecy often forces the crossing; and peripeteia is tragedy's sudden turn into peril. This is the board's natural cross-cut: not whole traditions, but shared shapes of being pulled into danger.",
      "targets": [
        "call to adventure",
        "crossing the threshold",
        "belly of the whale",
        "katabasis",
        "fatalistic prophecy",
        "peripeteia"
      ],
      "reasons": {
        "call to adventure": "The summons that draws a hero out of ordinary life toward larger stakes.",
        "crossing the threshold": "The passage from the familiar world into the zone of adventure.",
        "belly of the whale": "Enclosure or symbolic death at the heart of initiation.",
        "katabasis": "Underworld descent as an intensified form of ordeal.",
        "fatalistic prophecy": "A foretelling that presses characters toward danger they struggle to escape or fulfill.",
        "peripeteia": "Tragedy's sudden reversal into a worsened fortune."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How tragedy, epic, and the hero’s journey organize action",
    "summary": "Distinguish Aristotle’s account of tragic plot, Homeric storytelling conventions, and Campbell’s comparative model.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A tragedy can tighten around one decisive change. An epic can open deep into a story and reveal earlier events later. A hero’s journey can organize a story around departure, ordeal, and return. Each approach gives a different account of how actions acquire meaning.\n\nIn the *Poetics*, Aristotle gives special weight to the **unity of action**. The events should form a whole in which one development makes another intelligible. Later critics codified the familiar **classical unities** of action, time, and place. A **peripeteia** is a reversal, and an **anagnorisis** is a recognition, a change from ignorance to knowledge. The two can coincide. In *Oedipus*, information meant to reassure the king helps reveal who he is. When the audience knows what a character has yet to discover, the gap can create **dramatic irony**. **Hamartia** is an error or misstep that can matter to a tragic outcome. Aristotle connects tragedy with pity, fear, and **catharsis**, whose precise meaning remains debated.\n\nHomeric epic has a different scale. The *Odyssey* invokes the **Muse** and starts **in medias res**, after much of Odysseus’s wandering has already happened. Its opening books follow his son Telemachus, a sequence known as the **Telemachy**. In the Greek, **dactylic hexameter** gives the verse a six-foot pattern. **Formulaic epithets** are recurring descriptions that can fit regular positions in that verse. An epic can also use catalogs to evoke the wider world of the story.\n\nJoseph Campbell’s **monomyth** is a later model for comparing stories. Its broad movements are departure, initiation, and return. A call may set the journey in motion. Crossing a threshold can bring a mentor or an ordeal. The **ultimate boon** is a gain the hero can carry back. **Katabasis**, a descent to the underworld, is one way a story can stage an encounter with death. The same episode can serve a particular epic plot and also invite comparison with a pattern found elsewhere."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Gemini"
      },
      {
        "name": "Cursor"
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
      "puzzleId": "classical-narrative-architecture",
      "puzzleRevision": "fnv1a32:0b67a7ea",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:anagnorisis": {
          "x": 313.32,
          "y": 157.89,
          "pinned": false
        },
        "term:catharsis": {
          "x": 256.57,
          "y": 62.49,
          "pinned": false
        },
        "term:hamartia": {
          "x": 365.04,
          "y": 252.51,
          "pinned": false
        },
        "term:peripeteia": {
          "x": 427.01,
          "y": 168.14,
          "pinned": false
        },
        "term:classical unities": {
          "x": 384.83,
          "y": 41.96,
          "pinned": false
        },
        "term:hubris": {
          "x": 492.93,
          "y": 95.08,
          "pinned": false
        },
        "term:in medias res": {
          "x": 217.35,
          "y": 471.08,
          "pinned": false
        },
        "term:invocation of the Muse": {
          "x": 236.51,
          "y": 314.01,
          "pinned": false
        },
        "term:dactylic hexameter": {
          "x": 338.92,
          "y": 551.28,
          "pinned": false
        },
        "term:formulaic epithets": {
          "x": 81.67,
          "y": 524.01,
          "pinned": false
        },
        "term:Telemachy": {
          "x": 115.73,
          "y": 395.4,
          "pinned": false
        },
        "term:epic catalog": {
          "x": 203.99,
          "y": 597,
          "pinned": false
        },
        "term:call to adventure": {
          "x": 614.96,
          "y": 396.14,
          "pinned": false
        },
        "term:crossing the threshold": {
          "x": 767.25,
          "y": 318.7,
          "pinned": false
        },
        "term:meeting with the mentor": {
          "x": 748.62,
          "y": 507.54,
          "pinned": false
        },
        "term:belly of the whale": {
          "x": 467.67,
          "y": 453.94,
          "pinned": false
        },
        "term:apotheosis": {
          "x": 628.95,
          "y": 263.82,
          "pinned": false
        },
        "term:ultimate boon": {
          "x": 589.82,
          "y": 536.39,
          "pinned": false
        },
        "term:katabasis": {
          "x": 339.5,
          "y": 418.23,
          "pinned": false
        },
        "term:dramatic irony": {
          "x": 186.59,
          "y": 160.53,
          "pinned": false
        },
        "term:fatalistic prophecy": {
          "x": 492.32,
          "y": 291.23,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3429.74,
        "score": 3429.744420115724
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:06:38.818Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "classical-narrative-architecture",
      "puzzleRevision": "fnv1a32:0b67a7ea",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 234.38,
          "pinned": false
        },
        "cluster:1": {
          "x": 278.48,
          "y": 479.81,
          "pinned": false
        },
        "cluster:2": {
          "x": 771.52,
          "y": 479.81,
          "pinned": false
        }
      },
      "bridges": {
        "term:katabasis": {
          "x": 525,
          "y": 479.81,
          "pinned": false
        },
        "term:dramatic irony": {
          "x": 305.57,
          "y": 260.93,
          "pinned": false
        },
        "term:fatalistic prophecy": {
          "x": 522.61,
          "y": 409.14,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "anagnorisis",
          "catharsis",
          "hamartia",
          "peripeteia",
          "classical unities",
          "hubris"
        ],
        "cluster:1": [
          "in medias res",
          "invocation of the Muse",
          "dactylic hexameter",
          "formulaic epithets",
          "Telemachy",
          "epic catalog"
        ],
        "cluster:2": [
          "call to adventure",
          "crossing the threshold",
          "meeting with the mentor",
          "belly of the whale",
          "apotheosis",
          "ultimate boon"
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
        "totalLength": 412.73223510624587
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:06:40.872Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "classical-narrative-architecture",
      "puzzleRevision": "fnv1a32:0b67a7ea",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:anagnorisis": {
          "x": 200.72,
          "y": 267.6
        },
        "term:catharsis": {
          "x": 311.68,
          "y": 598
        },
        "term:hamartia": {
          "x": 425.78,
          "y": 453.25
        },
        "term:peripeteia": {
          "x": 160.26,
          "y": 577.88
        },
        "term:classical unities": {
          "x": 73.55,
          "y": 458.75
        },
        "term:hubris": {
          "x": 127.42,
          "y": 343.16
        },
        "term:in medias res": {
          "x": 709.06,
          "y": 142.49
        },
        "term:invocation of the Muse": {
          "x": 328.78,
          "y": 178.97
        },
        "term:dactylic hexameter": {
          "x": 247.21,
          "y": 22
        },
        "term:formulaic epithets": {
          "x": 412.6,
          "y": 22
        },
        "term:Telemachy": {
          "x": 549.38,
          "y": 22
        },
        "term:epic catalog": {
          "x": 667.37,
          "y": 22
        },
        "term:call to adventure": {
          "x": 550.39,
          "y": 455.79
        },
        "term:crossing the threshold": {
          "x": 842.1,
          "y": 317.28
        },
        "term:meeting with the mentor": {
          "x": 867.55,
          "y": 542.58
        },
        "term:belly of the whale": {
          "x": 667.02,
          "y": 285.53
        },
        "term:apotheosis": {
          "x": 727.81,
          "y": 598
        },
        "term:ultimate boon": {
          "x": 603.9,
          "y": 592.19
        },
        "term:katabasis": {
          "x": 535.89,
          "y": 323.61
        },
        "term:dramatic irony": {
          "x": 411.44,
          "y": 321.96
        },
        "term:fatalistic prophecy": {
          "x": 451.19,
          "y": 587.07
        },
        "cluster:0": {
          "x": 261.52,
          "y": 434.48
        },
        "cluster:1": {
          "x": 525.29,
          "y": 167.97
        },
        "cluster:2": {
          "x": 715.13,
          "y": 446.93
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:06:43.157Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:06:36.370Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
