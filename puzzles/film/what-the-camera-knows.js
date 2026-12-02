// Generated from content/puzzles/what-the-camera-knows.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "what-the-camera-knows",
  "title": "What the camera knows",
  "category": "film",
  "info": {
    "text": "How cinematography takes a position on knowledge: sharing a character's perception, surveying the scene from above, or signalling that the camera itself cannot be trusted.",
    "links": [
      {
        "href": "wiki:Cinematography"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-alignment",
      "name": "Alignment",
      "color": "teal",
      "fact": "Cinematographic alignment positions the viewer to share a character's perceptual experience: a point-of-view shot shows the world exactly as a character sees it; an eyeline match cuts between a glancing character and what they see; a reaction shot cuts to their face as they respond to what they have just seen; and a subjective camera renders the character's inner state so completely that the viewer's look becomes their own.",
      "terms": [
        "point-of-view shot",
        "eyeline match",
        "reaction shot",
        "subjective camera"
      ],
      "seeds": [
        "point-of-view shot",
        "eyeline match"
      ],
      "termInfo": {
        "point-of-view shot": {
          "text": "A shot explicitly representing what a character sees from their optical position, aligning the viewer's perception with theirs.",
          "links": [
            {
              "href": "wiki:Point of view shot"
            }
          ]
        },
        "eyeline match": {
          "text": "A continuity cut that follows a character looking with a shot of what they look at, using spatial logic to structure the viewer's alignment with their gaze.",
          "links": [
            {
              "href": "wiki:Eyeline match"
            }
          ]
        },
        "reaction shot": {
          "text": "A cut to a character's face (typically a close-up) as they receive what they have seen or heard, inviting the viewer to read and align with their response.",
          "links": [
            {
              "href": "wiki:Reaction shot"
            }
          ]
        },
        "subjective camera": {
          "text": "The broader technique family in which camera choices -- tilting, blurring, distorting -- render a character's perceptual or psychological state rather than showing only what they literally see.",
          "links": [
            {
              "href": "wiki:Subjective camera"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Film theory"
          }
        ]
      }
    },
    {
      "id": "cluster-survey",
      "name": "The surveying camera",
      "color": "blue",
      "fact": "The surveying camera occupies a position no character in the scene can share: an establishing shot surveys a location before any character enters it; a high-angle shot looks down from a height no participant occupies; a long shot diminishes figures within their environment, giving the viewer more contextual knowledge than any character has; and a bird's-eye view provides an overhead, god's-eye perspective entirely removed from human scale.",
      "terms": [
        "establishing shot",
        "high-angle shot",
        "long shot",
        "bird's-eye view"
      ],
      "seeds": [
        "establishing shot",
        "high-angle shot"
      ],
      "termInfo": {
        "establishing shot": {
          "text": "A wide or long shot that surveys a setting before or between scenes, giving the viewer spatial knowledge that precedes and exceeds any character's entry into the space.",
          "links": [
            {
              "href": "wiki:Establishing shot"
            }
          ]
        },
        "high-angle shot": {
          "text": "A shot taken from above the subject's eye level, looking down -- a position inaccessible to any character in the scene, surveying them from a height they cannot occupy.",
          "links": [
            {
              "href": "wiki:Camera angle"
            }
          ]
        },
        "long shot": {
          "text": "A shot that situates a human figure within a wider environment, giving the viewer environmental knowledge that dwarfs the character's own field of view.",
          "links": [
            {
              "href": "wiki:Long shot"
            }
          ]
        },
        "bird's-eye view": {
          "text": "A shot taken from directly overhead, giving a completely top-down perspective -- the most extreme form of the surveying camera, representing a vantage point no character could occupy.",
          "links": [
            {
              "href": "wiki:Bird's-eye view"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Camera angle"
          }
        ]
      }
    },
    {
      "id": "cluster-disturbance",
      "name": "Disturbance",
      "color": "amber",
      "fact": "The camera can declare its own unreliability: a Dutch tilt cants the frame off its horizontal axis to signal psychological unease or moral distortion; a dolly zoom keeps a subject at constant screen size while the background warps, producing a disorientation of space that defies normal perception; a whip pan moves the camera so fast the image blurs into abstraction; and a slow zoom imperceptibly advances on a subject until the viewer senses, before they consciously register, that something has changed.",
      "terms": [
        "Dutch tilt",
        "dolly zoom",
        "whip pan",
        "slow zoom"
      ],
      "seeds": [
        "Dutch tilt",
        "dolly zoom"
      ],
      "termInfo": {
        "Dutch tilt": {
          "text": "A shot in which the camera is canted sideways so the frame is no longer level, used to signal psychological instability, moral distortion, or impending threat.",
          "links": [
            {
              "href": "wiki:Dutch angle"
            }
          ]
        },
        "dolly zoom": {
          "text": "A technique in which the camera moves toward or away from a subject while the lens zooms in the opposite direction, keeping the subject constant while the background warps -- producing the disorientation associated with vertigo and dread.",
          "links": [
            {
              "href": "wiki:Dolly zoom"
            }
          ]
        },
        "whip pan": {
          "text": "An extremely rapid pan that blurs the image into abstraction, used to create disorientation, suggest time passing, or jolt the viewer's spatial orientation.",
          "links": [
            {
              "href": "wiki:Whip pan"
            }
          ]
        },
        "slow zoom": {
          "text": "A barely perceptible zoom, typically toward a subject, that creates a growing sense of unease before the viewer consciously registers the movement -- associated with directors like Kubrick and Spielberg.",
          "links": [
            {
              "href": "wiki:Zoom lens"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Film technique"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-surveillance",
      "term": "surveillance shot",
      "clusters": [
        0,
        1
      ],
      "fact": "A surveillance shot fuses both positions: the viewer is aligned with the watcher's point of view, sharing their look, but from a high-angle or concealed position the watched subject cannot see or reciprocate. The combination -- alignment without exchange, survey without disclosure -- captures the voyeuristic dynamic that film theorists have tied to cinema's structural power over its subjects.",
      "info": {
        "text": "A shot that represents the act of watching an unknowing subject, typically from an elevated or concealed position, aligning the viewer with the watcher's perspective while establishing the subject's unawareness.",
        "links": [
          {
            "href": "wiki:Surveillance in film"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "point-of-view shot",
        "high-angle shot"
      ]
    }
  ],
  "lenses": [
    {
      "id": "lens-geometric-distortion",
      "prompt": "Which two Disturbance techniques work by making space itself look geometrically wrong -- not just unstable or overwhelming, but showing spatial relationships that couldn't physically exist?",
      "explanation": "A Dutch tilt cants the frame off its horizontal axis so the world's geometry appears fundamentally skewed. A dolly zoom keeps a subject at constant screen size while the background warps in the opposite direction, producing depth relationships that defy physical reality. Both make space itself unreliable. The other two Disturbance terms work differently: a whip pan obscures space through speed; a slow zoom advances on it. Neither distorts its geometry.",
      "targets": [
        "Dutch tilt",
        "dolly zoom"
      ],
      "reasons": {
        "Dutch tilt": "Cants the frame so the world's horizontal is wrong -- the geometry of the scene itself is skewed.",
        "dolly zoom": "Moves camera and focal length in opposite directions, producing a depth relationship between subject and background that has no physical equivalent."
      }
    }
  ],
  "lensMode": "sequential",
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Whose view is this?",
    "summary": "Camera position and movement can align us with a character, survey a space, or unsettle perception.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A camera gives viewers access to a scene, but its position does not always belong to a character. Alignment brings us close to someone's experience. A point-of-view shot represents what a character sees; an eyeline match joins a shot of someone looking to a shot of what they look at. A reaction shot lets us read their response. A subjective camera can go further, using blur or distortion to suggest an altered state of perception.\n\nA surveying view gives a broader perspective. An establishing shot introduces a setting, a long shot places a figure within it, and a high-angle shot looks down from above. A bird's-eye view looks directly down. Such angles can provide spatial context or make a person seem small, but they do not automatically prove that no character could occupy the same position.\n\nOther techniques make the image itself feel unstable. A Dutch tilt cants the frame; a whip pan turns so quickly that the image blurs. A dolly zoom moves the camera while zooming in the opposite direction, keeping the subject roughly the same size as the background changes. A slow zoom changes the framing gradually without moving the camera. A surveillance shot can combine alignment with survey: we may share a watcher's view of a person who does not know they are being watched. The resulting knowledge also raises a question of power: who can look, and who is exposed to that look?"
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
      "puzzleId": "what-the-camera-knows",
      "puzzleRevision": "fnv1a32:8aee32de",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:point-of-view shot": {
          "x": 459.32,
          "y": 374.33,
          "pinned": false
        },
        "term:eyeline match": {
          "x": 561.77,
          "y": 478.37,
          "pinned": false
        },
        "term:reaction shot": {
          "x": 438.11,
          "y": 517,
          "pinned": false
        },
        "term:subjective camera": {
          "x": 316.91,
          "y": 443.31,
          "pinned": false
        },
        "term:establishing shot": {
          "x": 585.87,
          "y": 103,
          "pinned": false
        },
        "term:high-angle shot": {
          "x": 516.94,
          "y": 233.89,
          "pinned": false
        },
        "term:long shot": {
          "x": 642.38,
          "y": 219.33,
          "pinned": false
        },
        "term:bird's-eye view": {
          "x": 730.75,
          "y": 133.48,
          "pinned": false
        },
        "term:Dutch tilt": {
          "x": 394.99,
          "y": 199.32,
          "pinned": false
        },
        "term:dolly zoom": {
          "x": 345.92,
          "y": 298.89,
          "pinned": false
        },
        "term:whip pan": {
          "x": 330.82,
          "y": 116.59,
          "pinned": false
        },
        "term:slow zoom": {
          "x": 287.32,
          "y": 208.35,
          "pinned": false
        },
        "term:surveillance shot": {
          "x": 615.57,
          "y": 346.42,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1910.86,
        "score": 1910.8628670578257
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:41:50.907Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "what-the-camera-knows",
      "puzzleRevision": "fnv1a32:8aee32de",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 304.29,
          "y": 468.15,
          "pinned": false
        },
        "cluster:1": {
          "x": 304.29,
          "y": 167.85,
          "pinned": false
        },
        "cluster:2": {
          "x": 602.94,
          "y": 333.03,
          "pinned": true
        }
      },
      "bridges": {
        "term:surveillance shot": {
          "x": 388.47,
          "y": 325.01,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "point-of-view shot",
          "eyeline match",
          "reaction shot",
          "subjective camera"
        ],
        "cluster:1": [
          "establishing shot",
          "high-angle shot",
          "long shot",
          "bird's-eye view"
        ],
        "cluster:2": [
          "Dutch tilt",
          "dolly zoom",
          "whip pan",
          "slow zoom"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "reaction shot",
          "point-of-view shot",
          "subjective camera",
          "eyeline match"
        ],
        "cluster:1": [
          "long shot",
          "establishing shot",
          "bird's-eye view",
          "high-angle shot"
        ],
        "cluster:2": [
          "slow zoom",
          "dolly zoom",
          "Dutch tilt",
          "whip pan"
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
        "totalLength": 235.8344431009771
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:41:45.157Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "what-the-camera-knows",
      "puzzleRevision": "fnv1a32:8aee32de",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:point-of-view shot": {
          "x": 401.35,
          "y": 157.5
        },
        "term:eyeline match": {
          "x": 338.29,
          "y": 22
        },
        "term:reaction shot": {
          "x": 472.19,
          "y": 22
        },
        "term:subjective camera": {
          "x": 618.73,
          "y": 22
        },
        "term:establishing shot": {
          "x": 260.7,
          "y": 589.61
        },
        "term:high-angle shot": {
          "x": 291.13,
          "y": 267.74
        },
        "term:long shot": {
          "x": 170.36,
          "y": 490.75
        },
        "term:bird's-eye view": {
          "x": 162.52,
          "y": 363.39
        },
        "term:Dutch tilt": {
          "x": 779.6,
          "y": 333.69
        },
        "term:dolly zoom": {
          "x": 812.67,
          "y": 443.83
        },
        "term:whip pan": {
          "x": 757.78,
          "y": 537.64
        },
        "term:slow zoom": {
          "x": 653.76,
          "y": 555.58
        },
        "term:surveillance shot": {
          "x": 436.23,
          "y": 315.95
        },
        "cluster:0": {
          "x": 534.66,
          "y": 126.09
        },
        "cluster:1": {
          "x": 311.01,
          "y": 428.77
        },
        "cluster:2": {
          "x": 657.29,
          "y": 412.37
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T07:41:29.124Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:38:39.364Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
