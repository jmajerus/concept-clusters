// Generated from content/puzzles/performance-creates-meaning.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "performance-creates-meaning",
  "title": "Performance creates meaning",
  "category": "humanities",
  "info": {
    "text": "A theatrical performance creates meaning through interaction among the written work, embodied choices, design, and an audience responding in shared time and space.",
    "links": [
      {
        "href": "wiki:Theatre"
      }
    ],
    "citations": [
      {
        "title": "Approaching Drama",
        "author": "Maricopa Community Colleges",
        "publisher": "An Introduction to Literature",
        "url": "https://open.maricopa.edu/introlit/chapter/approaching-drama/"
      }
    ]
  },
  "clusters": [
    {
      "id": "written-work",
      "name": "Written work",
      "color": "teal",
      "fact": "A dramatic text supplies words, actions, structure, and information, but it usually leaves many choices of tone, movement, design, emphasis, and interpretation unresolved.",
      "terms": [
        "dialogue",
        "stage directions",
        "plot",
        "dramatic irony"
      ],
      "seeds": [
        "dialogue",
        "stage directions"
      ],
      "termInfo": {
        "dialogue": {
          "text": "Spoken exchange among characters through which action, conflict, information, and relationship are developed.",
          "links": [
            {
              "href": "wiki:Dialogue"
            }
          ]
        },
        "stage directions": {
          "text": "Written instructions or indications concerning action, movement, setting, expression, or technical events in a script.",
          "links": [
            {
              "href": "wiki:Blocking (stage)"
            }
          ]
        },
        "plot": {
          "text": "The arranged sequence and causal pattern of events in a dramatic work.",
          "links": [
            {
              "href": "wiki:Plot (narrative)"
            }
          ]
        },
        "dramatic irony": {
          "text": "A situation in which the audience knows information that one or more characters lack.",
          "links": [
            {
              "href": "wiki:Dramatic irony"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Drama"
          }
        ]
      }
    },
    {
      "id": "embodied-performance",
      "name": "Embodied performance",
      "color": "blue",
      "fact": "Actors make a text present through bodies and voices: gesture, delivery, placement, and timing turn written possibilities into particular relationships and actions.",
      "terms": [
        "gesture",
        "vocal delivery",
        "blocking",
        "pacing"
      ],
      "seeds": [
        "gesture",
        "blocking"
      ],
      "termInfo": {
        "gesture": {
          "text": "A movement or bodily expression that communicates action, emotion, intention, relationship, or social meaning.",
          "links": [
            {
              "href": "wiki:Gesture"
            }
          ]
        },
        "vocal delivery": {
          "text": "The use of volume, pitch, pace, stress, articulation, and tone in speaking a role.",
          "links": [
            {
              "href": "wiki:Paralanguage"
            }
          ]
        },
        "blocking": {
          "text": "The planned positions and movements of performers within the performance space.",
          "links": [
            {
              "href": "wiki:Blocking (stage)"
            }
          ]
        },
        "pacing": {
          "text": "The experienced speed and rhythm of dialogue, action, pause, and transition in a performance.",
          "links": [
            {
              "href": "wiki:Tempo"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Acting"
          }
        ]
      }
    },
    {
      "id": "design-and-staging",
      "name": "Design and staging",
      "color": "amber",
      "fact": "Lighting, costume, scenery, and sound organize the sensory world of a production, guiding attention and making historical, emotional, social, and symbolic claims.",
      "terms": [
        "lighting",
        "costume",
        "set design",
        "sound design"
      ],
      "seeds": [
        "lighting",
        "costume"
      ],
      "termInfo": {
        "lighting": {
          "text": "The design and control of illumination, visibility, color, contrast, focus, and cue timing in performance.",
          "links": [
            {
              "href": "wiki:Stage lighting"
            }
          ]
        },
        "costume": {
          "text": "Clothing and appearance designed or selected to help establish character, period, status, movement, and visual composition.",
          "links": [
            {
              "href": "wiki:Costume design"
            }
          ]
        },
        "set design": {
          "text": "The creation of scenery and spatial environments for a theatrical production.",
          "links": [
            {
              "href": "wiki:Scenic design"
            }
          ]
        },
        "sound design": {
          "text": "The planning and realization of music, ambience, effects, amplification, and silence for a production.",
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
            "href": "wiki:Stagecraft"
          }
        ]
      }
    },
    {
      "id": "audience-and-reception",
      "name": "Audience and reception",
      "color": "magenta",
      "fact": "A performance unfolds for spectators whose expectations, collective attention, interpretations, and responses help make each live event socially and aesthetically distinct.",
      "terms": [
        "audience expectation",
        "shared attention",
        "interpretation",
        "applause"
      ],
      "seeds": [
        "interpretation",
        "applause"
      ],
      "termInfo": {
        "audience expectation": {
          "text": "What spectators anticipate because of genre, publicity, prior knowledge, culture, and earlier experience.",
          "links": [
            {
              "href": "wiki:Audience"
            }
          ]
        },
        "shared attention": {
          "text": "A condition in which spectators attend to the same unfolding event while also being aware of one another's presence and responses.",
          "links": [
            {
              "href": "wiki:Audience"
            }
          ]
        },
        "interpretation": {
          "text": "The process of constructing meaning from the production's words, actions, designs, conventions, and context.",
          "links": [
            {
              "href": "wiki:Reception theory"
            }
          ]
        },
        "applause": {
          "text": "Clapping or another collective response used to express approval, recognition, or participation in a live event.",
          "links": [
            {
              "href": "wiki:Applause"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Audience"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "subtext",
      "term": "subtext",
      "clusters": [
        0,
        1
      ],
      "fact": "Subtext connects the written work with embodied performance because actors and directors infer unspoken motives, tensions, and implications, then express them through voice, gesture, timing, and action.",
      "info": {
        "text": "Meaning implied beneath or beyond the literal words and explicit action of a scene.",
        "links": [
          {
            "href": "wiki:Subtext"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "dialogue",
        "vocal delivery"
      ]
    },
    {
      "id": "mise-en-sc-ne",
      "term": "mise-en-scène",
      "clusters": [
        1,
        2
      ],
      "fact": "Mise-en-scène connects performance with design by organizing bodies, movement, scenery, costume, lighting, and other visible or audible elements into one staged composition.",
      "info": {
        "text": "The arrangement of performers, setting, lighting, costume, movement, and related elements within a staged scene.",
        "links": [
          {
            "href": "wiki:Mise-en-scène"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "blocking",
        null
      ]
    },
    {
      "id": "theatrical-convention",
      "term": "theatrical convention",
      "clusters": [
        0,
        3
      ],
      "fact": "A theatrical convention connects the work with its audience because a shared rule or familiar device lets spectators understand stylized actions, narration, staging, or direct address without literal realism.",
      "info": {
        "text": "A learned practice or device that performers and audiences recognize as meaningful within theatre.",
        "links": [
          {
            "href": "wiki:Theatre"
          }
        ]
      },
      "relationKind": "cross-cutting"
    }
  ],
  "lenses": [
    {
      "id": "meaning-without-spoken-dialogue",
      "prompt": "Which concepts can communicate theatrical meaning to an audience without adding spoken dialogue?",
      "explanation": "Bodies, spatial arrangement, light, clothing, scenery, and sound can establish relationships, mood, status, setting, rhythm, and emphasis without changing the spoken text.",
      "targets": [
        "gesture",
        "blocking",
        "lighting",
        "costume",
        "set design",
        "sound design"
      ],
      "reasons": {
        "gesture": "Movement and expression can communicate intention, emotion, status, or relationship.",
        "blocking": "Where performers stand and move creates spatial relationships and visual emphasis.",
        "lighting": "Light can isolate, reveal, conceal, redirect attention, or establish atmosphere.",
        "costume": "Clothing and appearance communicate period, role, status, affiliation, and transformation.",
        "set design": "The scenic environment suggests place, scale, constraint, symbolism, and social world.",
        "sound design": "Music, ambience, silence, and effects shape setting, tension, rhythm, and expectation."
      }
    },
    {
      "id": "moment-to-moment-emphasis",
      "prompt": "Which concepts can alter moment-to-moment emphasis during a performance without changing the written script?",
      "explanation": "Delivery, movement, tempo, technical cues, and interpretive choices can make the same written scene feel comic, threatening, intimate, distant, urgent, or reflective.",
      "targets": [
        "vocal delivery",
        "blocking",
        "pacing",
        "lighting",
        "sound design",
        "interpretation"
      ],
      "reasons": {
        "vocal delivery": "Stress, pitch, volume, pause, and tone change how a line is heard.",
        "blocking": "Movement and position determine who is visually dominant or isolated at a given moment.",
        "pacing": "The timing of speech, action, and silence changes tension and emphasis.",
        "lighting": "A lighting cue can shift focus or transform the emotional temperature of a scene.",
        "sound design": "A sound or silence can prepare, punctuate, interrupt, or reframe an action.",
        "interpretation": "Performers and directors choose among plausible meanings and organize the production around them."
      }
    },
    {
      "id": "focusing-audience-attention",
      "prompt": "Which concepts can focus an audience's attention on a particular performer, action, or stage moment?",
      "explanation": "Spatial composition, timing, light, sound, and the audience's collective orientation can concentrate attention on one part of a complex live event.",
      "targets": [
        "blocking",
        "pacing",
        "lighting",
        "sound design",
        "shared attention"
      ],
      "reasons": {
        "blocking": "Position and movement can bring a performer or action into visual prominence.",
        "pacing": "A pause, acceleration, or delayed action can make a moment stand out.",
        "lighting": "Brightness, contrast, direction, and cue timing guide the eye.",
        "sound design": "A cue or change in sonic texture can redirect listening and anticipation.",
        "shared attention": "The audience's awareness of attending together helps create a common focus."
      }
    },
    {
      "id": "audience-meaning-making",
      "prompt": "Which concepts directly involve an audience's prior knowledge, attention, response, or interpretation?",
      "explanation": "Audiences bring expectations and knowledge, attend collectively, interpret what they perceive, and sometimes respond audibly. Conventions make many stage signs intelligible before any explicit explanation.",
      "targets": [
        "dramatic irony",
        "audience expectation",
        "shared attention",
        "interpretation",
        "applause",
        "theatrical convention"
      ],
      "reasons": {
        "dramatic irony": "It depends on the audience knowing something that one or more characters do not.",
        "audience expectation": "Genre, publicity, culture, and prior experience shape what spectators anticipate.",
        "shared attention": "Live spectators know that others are attending to the event with them.",
        "interpretation": "Meaning is completed through the audience's inferences, judgments, and emotional responses.",
        "applause": "Applause is a visible and audible audience response that can affect the live event.",
        "theatrical convention": "A learned convention allows audiences to recognize what a stylized action or device signifies."
      }
    },
    {
      "id": "repeated-performance-roles",
      "prompt": "Which concepts appeared in more than one of the preceding performance lenses?",
      "explanation": "These concepts perform several jobs at once: they shape meaning, control emphasis, organize attention, and connect production choices with audience experience.",
      "targets": [
        "blocking",
        "pacing",
        "lighting",
        "sound design",
        "shared attention",
        "interpretation"
      ],
      "reasons": {
        "blocking": "It communicated without dialogue, altered emphasis, and focused attention.",
        "pacing": "It altered emphasis and focused attention.",
        "lighting": "It communicated visually, altered emphasis, and focused attention.",
        "sound design": "It communicated without dialogue, altered emphasis, and focused attention.",
        "shared attention": "It focused the room and also belonged to audience meaning-making.",
        "interpretation": "It guided production choices and described the audience's construction of meaning."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Compare how meaning is produced and interpreted in written, visual, symbolic, and performed works.",
      "links": [
        {
          "href": "wiki:Performing arts"
        }
      ]
    },
    "entries": [
      {
        "id": "interpreting-a-text",
        "reason": "Begin with textual evidence, then examine how actors and designers realize or transform its possibilities in performance.",
        "via": [
          "dialogue",
          "subtext",
          "interpretation"
        ]
      },
      {
        "id": "reading-a-painting",
        "reason": "Compare a fixed visual composition with the changing visual emphasis created through staging, movement, and light.",
        "via": [
          "composition",
          "visual attention"
        ]
      },
      {
        "id": "myth-ritual-and-symbol",
        "reason": "Explore how repeated forms, symbols, and communal participation shape meaning beyond literal words.",
        "via": [
          "convention",
          "shared attention"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How a stage scene acquires meaning",
    "summary": "Follow one line from script to actor, staging, and audience.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "An actor says, “I kept your seat.” Delivered warmly, the line may welcome someone back. After a long pause, with the speaker standing between the visitor and the seat, it may sound like an accusation. The words stay the same while choices about voice, movement, and space change the relationship onstage.\n\nA **dramatic text** offers dialogue, actions, and stage directions. The plot controls when information arrives. If the audience already knows that the visitor plans to leave again, while the character speaking does not, the line can carry **dramatic irony**. Spectators hear a significance the speaker misses.\n\nActors make an interpretation audible and visible. They can give the words a **subtext**, an unspoken intention or feeling, through vocal delivery and gesture. **Blocking** is the arrangement of actors’ positions and movements. **Pacing** affects how long an audience has to register a glance, a pause, or a shift in power. Lighting can isolate the chair, costume can suggest a status difference, and sound can make a silence feel conspicuous. The **mise-en-scène** is the overall arrangement of the staged scene, including bodies, movement, and the space they occupy.\n\nSpectators bring expectations and share attention in real time. A **theatrical convention** gives them a way to understand a device, such as a character speaking directly to the audience while another acts as though they cannot hear. Laughter, silence, and applause are responses to what people perceive together. A later audience may respond differently to the same production."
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
      "puzzleId": "performance-creates-meaning",
      "puzzleRevision": "fnv1a32:0d759699",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:dialogue": {
          "x": 559.73,
          "y": 324.83,
          "pinned": false
        },
        "term:stage directions": {
          "x": 495.86,
          "y": 430.65,
          "pinned": false
        },
        "term:plot": {
          "x": 581.38,
          "y": 501.41,
          "pinned": false
        },
        "term:dramatic irony": {
          "x": 637.24,
          "y": 412.86,
          "pinned": false
        },
        "term:gesture": {
          "x": 507.46,
          "y": 23,
          "pinned": false
        },
        "term:vocal delivery": {
          "x": 490.29,
          "y": 135.75,
          "pinned": false
        },
        "term:blocking": {
          "x": 588.92,
          "y": 72.27,
          "pinned": false
        },
        "term:pacing": {
          "x": 422.16,
          "y": 48.13,
          "pinned": false
        },
        "term:lighting": {
          "x": 771.3,
          "y": 209.54,
          "pinned": false
        },
        "term:costume": {
          "x": 860.43,
          "y": 175.97,
          "pinned": false
        },
        "term:set design": {
          "x": 851.29,
          "y": 277.1,
          "pinned": false
        },
        "term:sound design": {
          "x": 740.71,
          "y": 316.23,
          "pinned": false
        },
        "term:audience expectation": {
          "x": 161.96,
          "y": 304.61,
          "pinned": false
        },
        "term:shared attention": {
          "x": 160.18,
          "y": 143.22,
          "pinned": false
        },
        "term:interpretation": {
          "x": 285.57,
          "y": 210.92,
          "pinned": false
        },
        "term:applause": {
          "x": 296.18,
          "y": 327.74,
          "pinned": false
        },
        "term:subtext": {
          "x": 555.17,
          "y": 229.68,
          "pinned": false
        },
        "term:mise-en-scène": {
          "x": 678.8,
          "y": 142.65,
          "pinned": false
        },
        "term:theatrical convention": {
          "x": 427.45,
          "y": 281,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2609.48,
        "score": 2609.4757145870585
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:31:32.226Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "performance-creates-meaning",
      "puzzleRevision": "fnv1a32:0d759699",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 743.37,
          "y": 545.24,
          "pinned": false
        },
        "cluster:1": {
          "x": 306.63,
          "y": 545.24,
          "pinned": false
        },
        "cluster:2": {
          "x": 306.63,
          "y": 250.76,
          "pinned": false
        },
        "cluster:3": {
          "x": 743.37,
          "y": 250.76,
          "pinned": false
        }
      },
      "bridges": {
        "term:subtext": {
          "x": 525,
          "y": 545.24,
          "pinned": false
        },
        "term:mise-en-scène": {
          "x": 306.63,
          "y": 398,
          "pinned": false
        },
        "term:theatrical convention": {
          "x": 743.37,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "dialogue",
          "stage directions",
          "plot",
          "dramatic irony"
        ],
        "cluster:1": [
          "gesture",
          "vocal delivery",
          "blocking",
          "pacing"
        ],
        "cluster:2": [
          "lighting",
          "costume",
          "set design",
          "sound design"
        ],
        "cluster:3": [
          "audience expectation",
          "shared attention",
          "interpretation",
          "applause"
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
        "totalLength": 319.91003170579165
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:31:34.256Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "performance-creates-meaning",
      "puzzleRevision": "fnv1a32:0d759699",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:dialogue": {
          "x": 406.81,
          "y": 216.58
        },
        "term:stage directions": {
          "x": 334.6,
          "y": 22
        },
        "term:plot": {
          "x": 498.16,
          "y": 22
        },
        "term:dramatic irony": {
          "x": 606.79,
          "y": 23.32
        },
        "term:gesture": {
          "x": 592.55,
          "y": 598
        },
        "term:vocal delivery": {
          "x": 544.02,
          "y": 383.37
        },
        "term:blocking": {
          "x": 338.27,
          "y": 497.87
        },
        "term:pacing": {
          "x": 362.14,
          "y": 598
        },
        "term:lighting": {
          "x": 204.29,
          "y": 434.69
        },
        "term:costume": {
          "x": 128.64,
          "y": 370.47
        },
        "term:set design": {
          "x": 121.38,
          "y": 265.18
        },
        "term:sound design": {
          "x": 205.23,
          "y": 177.52
        },
        "term:audience expectation": {
          "x": 747.98,
          "y": 155.16
        },
        "term:shared attention": {
          "x": 873.49,
          "y": 262.86
        },
        "term:interpretation": {
          "x": 849.73,
          "y": 407.43
        },
        "term:applause": {
          "x": 747.51,
          "y": 472.79
        },
        "term:subtext": {
          "x": 460.48,
          "y": 299.84
        },
        "term:mise-en-scène": {
          "x": 394.18,
          "y": 393.8
        },
        "term:theatrical convention": {
          "x": 572.08,
          "y": 198.35
        },
        "cluster:0": {
          "x": 444.91,
          "y": 108.16
        },
        "cluster:1": {
          "x": 475.48,
          "y": 526.92
        },
        "cluster:2": {
          "x": 271.42,
          "y": 308.21
        },
        "cluster:3": {
          "x": 701.73,
          "y": 333.66
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:31:36.942Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:31:29.992Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
