// Generated from content/puzzles/sound-design-in-film.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "sound-design-in-film",
  "title": "Sound design in film",
  "category": "film",
  "info": {
    "text": "A film's soundtrack is built in layers -- what the characters could hear, what only the audience hears, and the craft that shapes both into a mix.",
    "links": [
      {
        "href": "wiki:Sound design"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-diegetic-sound",
      "name": "Diegetic sound",
      "color": "teal",
      "fact": "Diegetic sound is anything the characters themselves could plausibly hear: dialogue between them, the footsteps and clatter built afterward through foley, the hum of a location's ambient sound, and music that has a source inside the scene itself.",
      "terms": [
        "dialogue",
        "foley",
        "ambient sound",
        "source music"
      ],
      "seeds": [
        "dialogue",
        "ambient sound"
      ],
      "termInfo": {
        "ambient sound": {
          "text": "The hum, traffic, or chatter that fills a location, usually captured live along with dialogue.",
          "links": [
            {
              "href": "wiki:Background noise"
            }
          ]
        },
        "dialogue": {
          "text": "Spoken exchange between characters -- the most familiar kind of diegetic sound.",
          "links": [
            {
              "href": "wiki:Dialogue"
            }
          ]
        },
        "foley": {
          "text": "Everyday sound effects -- footsteps, cloth, breaking glass -- recreated and added in post-production rather than captured live.",
          "links": [
            {
              "href": "wiki:Foley (sound design)"
            }
          ]
        },
        "source music": {
          "text": "Music with a source inside the scene itself -- a radio playing, a band performing -- also called diegetic music.",
          "links": [
            {
              "href": "wiki:Diegetic music"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Diegesis"
          }
        ]
      }
    },
    {
      "id": "cluster-non-diegetic-sound",
      "name": "Non-diegetic sound",
      "color": "blue",
      "fact": "Non-diegetic sound reaches only the audience, never the characters: an orchestral score, a narrator's voice-over no one in the scene can hear, and a leitmotif that returns each time to cue a character or idea before a single word is spoken.",
      "terms": [
        "score",
        "voice-over narration",
        "leitmotif"
      ],
      "seeds": [
        "score",
        "voice-over narration"
      ],
      "termInfo": {
        "leitmotif": {
          "text": "A short, recurring musical phrase tied to a character, place, or idea, returning each time it matters.",
          "links": [
            {
              "href": "wiki:Leitmotif"
            }
          ]
        },
        "score": {
          "text": "Original music composed for the film, heard by the audience but not by the characters.",
          "links": [
            {
              "href": "wiki:Film score"
            }
          ]
        },
        "voice-over narration": {
          "text": "A narrating voice laid over the picture, addressing the audience from outside the story world.",
          "links": [
            {
              "href": "wiki:Voice-over"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Diegesis"
          }
        ]
      }
    },
    {
      "id": "cluster-sound-editing-and-design",
      "name": "Sound editing and design",
      "color": "amber",
      "fact": "Sound editing and design shapes everything that ends up in the mix: a J cut lets the next scene's sound arrive before its picture does, ADR replaces dialogue after the fact when the set recording won't work, sound mixing balances every layer together, and sometimes the most powerful choice is silence.",
      "terms": [
        "J cut",
        "ADR",
        "sound mixing",
        "silence"
      ],
      "seeds": [
        "sound mixing",
        "silence"
      ],
      "termInfo": {
        "ADR": {
          "text": "Automated Dialogue Replacement -- re-recording an actor's lines in a studio to replace dialogue that couldn't be used from the set.",
          "links": [
            {
              "href": "wiki:Automated dialogue replacement"
            }
          ]
        },
        "J cut": {
          "text": "An edit where the next scene's audio starts before its picture does, leading the viewer into the cut by ear first.",
          "links": [
            {
              "href": "wiki:J cut"
            }
          ]
        },
        "silence": {
          "text": "The deliberate absence of sound, used as a choice rather than a default."
        },
        "sound mixing": {
          "text": "Balancing every layer of dialogue, effects, and music into the finished soundtrack.",
          "links": [
            {
              "href": "wiki:Sound design"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Sound design"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-metadiegetic-sound",
      "term": "metadiegetic sound",
      "clusters": [
        0,
        1
      ],
      "fact": "Metadiegetic sound exists only inside one character's mind -- heard by no one else in the scene, yet audible to the film's audience the way non-diegetic sound is.",
      "info": {
        "text": "Sound, often music, presented as a character's internal experience -- imagined, remembered, or hallucinated, rather than truly heard by anyone in the scene.",
        "links": [
          {
            "href": "wiki:Diegesis"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        null
      ]
    },
    {
      "id": "bridge-sync-sound",
      "term": "sync sound",
      "clusters": [
        0,
        2
      ],
      "fact": "Sync sound is dialogue recorded live on set and kept in the final mix -- the direct alternative to replacing it later with ADR.",
      "info": {
        "text": "Sound recorded at the same time as the picture, synchronized to it exactly.",
        "links": [
          {
            "href": "wiki:Sync sound"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "dialogue",
        "ADR"
      ]
    },
    {
      "id": "bridge-needle-drop",
      "term": "needle drop",
      "clusters": [
        1,
        2
      ],
      "fact": "A needle drop swaps an original score for a licensed, pre-existing recording -- a choice made during the mix, in place of composing new music.",
      "info": {
        "text": "The use of a pre-existing, licensed recording as a film's music instead of an original composition.",
        "links": [
          {
            "href": "wiki:Needle drop"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "score",
        "sound mixing"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "captured-during-production",
      "prompt": "Which concepts are sound captured or preserved live while filming, rather than added or replaced afterward?",
      "explanation": "Dialogue and ambient sound are usually captured live on set, and sync sound names exactly that practice -- recording kept and used as-is, in contrast to sound built afterward like foley or replaced afterward like ADR.",
      "targets": [
        "dialogue",
        "ambient sound",
        "sync sound"
      ],
      "reasons": {
        "ambient sound": "A location's background noise is normally captured live along with everything else.",
        "dialogue": "Actors' lines are normally recorded live during the take.",
        "sync sound": "Names the practice of keeping live-recorded sound, in sync, in the final mix."
      }
    },
    {
      "id": "reshaping-after-the-fact",
      "prompt": "Which concepts are techniques for reshaping or replacing sound that already exists, rather than a type of sound itself?",
      "explanation": "ADR replaces a recorded performance, sound mixing reshapes the balance among everything already gathered, and a needle drop replaces an original score with something that already existed -- all three operate on sound that's already there, rather than naming a category of sound.",
      "targets": [
        "ADR",
        "sound mixing",
        "needle drop"
      ],
      "reasons": {
        "ADR": "Re-records dialogue that already exists to replace what was captured on set.",
        "needle drop": "Replaces an original score with a pre-existing recording.",
        "sound mixing": "Reshapes the balance among sound elements that are already recorded."
      }
    },
    {
      "id": "blurring-the-source",
      "prompt": "Which concepts involve a sound whose place in -- or out of -- the story world isn't a clean either/or?",
      "explanation": "Metadiegetic sound exists only inside one character's head -- diegetic to them, non-diegetic to everyone else. Silence isn't a placement within either category at all; it's the deliberate absence of both. And a needle drop's status depends entirely on how a scene stages it -- the same licensed song can play from a diegetic radio or float in as pure non-diegetic commentary.",
      "targets": [
        "metadiegetic sound",
        "silence",
        "needle drop"
      ],
      "reasons": {
        "metadiegetic sound": "Diegetic to the one character imagining or remembering it, non-diegetic to everyone else in the scene.",
        "needle drop": "Can function diegetically or non-diegetically depending entirely on how a scene stages it.",
        "silence": "A deliberate absence of sound altogether, not a placement within either category."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Where the sound layer connects to the rest of film craft, and to the musical fundamentals underneath a score."
    },
    "entries": [
      {
        "id": "film-theory-basics",
        "reason": "See how the visual survey of cinematography, editing, and narrative pairs with the sound layer this puzzle adds.",
        "via": [
          "editing",
          "narrative"
        ]
      },
      {
        "id": "music-theory-basics",
        "reason": "A film score draws on the same building blocks of harmony and melody covered there -- see where a leitmotif actually comes from.",
        "via": [
          "leitmotif",
          "harmony"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Listening to a film",
    "summary": "The source of a sound and the way it is edited can change our sense of a scene.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A film's soundtrack tells us about its world and guides our attention. Diegetic sound belongs to that world: characters can potentially hear dialogue, ambient traffic, or source music playing on a radio. Foley recreates everyday sounds such as footsteps or rustling clothing in post-production; it can still represent a sound within the scene even though it was recorded later.\n\nNon-diegetic sound is presented to the audience from outside the story world. A score may support mood or anticipation; a leitmotif is a recurring musical phrase associated with a person, place, or idea. Voice-over narration can also address us from outside the immediate scene. The boundary can be deliberately ambiguous: a sound representing one character's memory or imagination is often called metadiegetic, because it belongs to that character's experience without being audible to others in the scene.\n\nSound editing and mixing shape how those layers meet. Sync sound is recorded on set in step with the picture; ADR replaces dialogue through later recording. A J cut lets sound from the next scene begin before its image appears, carrying the listener across an edit. A needle drop uses an existing recording, which may come from within the story or accompany it from outside. Mixing balances dialogue, effects, music, and silence; each can change what the same image seems to mean."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
      },
      {
        "name": "Codex (GPT-6.1 Terra)",
        "reasoning": "medium"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "sound-design-in-film",
      "puzzleRevision": "fnv1a32:f1bd3e34",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:dialogue": {
          "x": 379.87,
          "y": 414.6,
          "pinned": false
        },
        "term:foley": {
          "x": 438.75,
          "y": 516.62,
          "pinned": false
        },
        "term:ambient sound": {
          "x": 493.31,
          "y": 427.26,
          "pinned": false
        },
        "term:source music": {
          "x": 337.2,
          "y": 517,
          "pinned": false
        },
        "term:score": {
          "x": 464.93,
          "y": 179.71,
          "pinned": false
        },
        "term:voice-over narration": {
          "x": 583.49,
          "y": 224.62,
          "pinned": false
        },
        "term:leitmotif": {
          "x": 515.7,
          "y": 103,
          "pinned": false
        },
        "term:J cut": {
          "x": 247.48,
          "y": 260.69,
          "pinned": false
        },
        "term:ADR": {
          "x": 318.72,
          "y": 277.48,
          "pinned": false
        },
        "term:sound mixing": {
          "x": 312.23,
          "y": 182.46,
          "pinned": false
        },
        "term:silence": {
          "x": 204.46,
          "y": 186.45,
          "pinned": false
        },
        "term:metadiegetic sound": {
          "x": 431.46,
          "y": 295.4,
          "pinned": false
        },
        "term:sync sound": {
          "x": 289.61,
          "y": 361.53,
          "pinned": false
        },
        "term:needle drop": {
          "x": 402.98,
          "y": 103.26,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1877.87,
        "score": 1877.868158105357
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:43:00.040Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "sound-design-in-film",
      "puzzleRevision": "fnv1a32:f1bd3e34",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 690.49,
          "y": 379.5,
          "pinned": false
        },
        "cluster:1": {
          "x": 269.51,
          "y": 379.5,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 194.99,
          "pinned": false
        }
      },
      "bridges": {
        "term:metadiegetic sound": {
          "x": 480,
          "y": 379.5,
          "pinned": false
        },
        "term:sync sound": {
          "x": 658.79,
          "y": 213.71,
          "pinned": false
        },
        "term:needle drop": {
          "x": 301.21,
          "y": 213.71,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "dialogue",
          "foley",
          "ambient sound",
          "source music"
        ],
        "cluster:1": [
          "score",
          "voice-over narration",
          "leitmotif"
        ],
        "cluster:2": [
          "J cut",
          "ADR",
          "sound mixing",
          "silence"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "dialogue",
          "ambient sound",
          "source music",
          "foley"
        ],
        "cluster:1": [
          "score",
          "voice-over narration",
          "leitmotif"
        ],
        "cluster:2": [
          "ADR",
          "sound mixing",
          "silence",
          "J cut"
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
        "edgeNodeIntersections": 0,
        "totalLength": 730.9020206505039
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:42:56.333Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "sound-design-in-film",
      "puzzleRevision": "fnv1a32:f1bd3e34",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:dialogue": {
          "x": 534.43,
          "y": 229.85
        },
        "term:foley": {
          "x": 603.42,
          "y": 22
        },
        "term:ambient sound": {
          "x": 710.24,
          "y": 41.47
        },
        "term:source music": {
          "x": 762.51,
          "y": 161.32
        },
        "term:score": {
          "x": 536.04,
          "y": 471.09
        },
        "term:voice-over narration": {
          "x": 827.59,
          "y": 425.72
        },
        "term:leitmotif": {
          "x": 746.69,
          "y": 544.13
        },
        "term:J cut": {
          "x": 213.88,
          "y": 529.59
        },
        "term:ADR": {
          "x": 412.05,
          "y": 366.34
        },
        "term:sound mixing": {
          "x": 430.73,
          "y": 470.11
        },
        "term:silence": {
          "x": 134.3,
          "y": 437.1
        },
        "term:metadiegetic sound": {
          "x": 660.31,
          "y": 275.64
        },
        "term:sync sound": {
          "x": 436.37,
          "y": 276.62
        },
        "term:needle drop": {
          "x": 507.96,
          "y": 372.51
        },
        "cluster:0": {
          "x": 606.84,
          "y": 132.56
        },
        "cluster:1": {
          "x": 656.55,
          "y": 440.96
        },
        "cluster:2": {
          "x": 279.86,
          "y": 402.33
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T07:42:51.522Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:12:40.429Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
