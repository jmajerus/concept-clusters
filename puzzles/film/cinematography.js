// Generated from content/puzzles/cinematography.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "cinematography",
  "title": "Cinematography: the visual language of film",
  "category": "film",
  "info": {
    "text": "How a cinematographer shapes meaning through composition of the frame, movement of the camera, and control of light.",
    "links": [
      {
        "href": "wiki:Cinematography"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-composition",
      "name": "Composition",
      "color": "teal",
      "fact": "Cinematographic composition organizes visual elements within the frame: framing establishes what falls inside the shot boundary and what is excluded; rule of thirds distributes visual tension across the image by aligning subjects with a grid's lines and intersections; negative space surrounds a subject and gives the frame room to breathe; and deep focus keeps foreground and background simultaneously sharp, allowing meaning to accumulate at multiple depths.",
      "terms": [
        "framing",
        "deep focus",
        "rule of thirds",
        "negative space"
      ],
      "seeds": [
        "framing",
        "deep focus"
      ],
      "termInfo": {
        "framing": {
          "text": "The decision of what falls within the shot's borders -- who stands where, how much of the body appears, what angle the lens takes -- and what the frame implies beyond its edges.",
          "links": [
            {
              "href": "wiki:Shot (filmmaking)"
            }
          ]
        },
        "deep focus": {
          "text": "A technique, associated with cinematographer Gregg Toland and Citizen Kane, in which a short focal length and small aperture keep objects at widely different distances from the camera simultaneously sharp.",
          "links": [
            {
              "href": "wiki:Deep focus"
            }
          ]
        },
        "rule of thirds": {
          "text": "A compositional guideline that divides the frame into a 3x3 grid and places subjects or horizons along its lines or at its intersections rather than dead-center.",
          "links": [
            {
              "href": "wiki:Rule of thirds"
            }
          ]
        },
        "negative space": {
          "text": "The empty or background area surrounding the main subject, used actively by cinematographers to create breathing room, isolation, or weight.",
          "links": [
            {
              "href": "wiki:Negative space"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Film frame"
          }
        ]
      }
    },
    {
      "id": "cluster-camera-movement",
      "name": "Camera movement",
      "color": "blue",
      "fact": "Camera movement shapes the viewer's spatial and emotional relationship to the scene: a pan rotates the camera horizontally on its axis to survey an environment; a tracking shot moves the whole camera bodily alongside or toward action; a crane shot ascends or descends to reframe the scene from above or below; and handheld camera creates an unstable, bodily immediacy to its subjects.",
      "terms": [
        "tracking shot",
        "pan",
        "crane shot",
        "handheld camera"
      ],
      "seeds": [
        "tracking shot",
        "pan"
      ],
      "termInfo": {
        "tracking shot": {
          "text": "A shot in which the camera moves bodily through space alongside or toward a subject, typically mounted on a dolly, tracks, or vehicle.",
          "links": [
            {
              "href": "wiki:Tracking shot"
            }
          ]
        },
        "pan": {
          "text": "A horizontal rotation of the camera on its vertical axis, used to survey a space or follow a subject while the camera's base position stays fixed.",
          "links": [
            {
              "href": "wiki:Panning (camera)"
            }
          ]
        },
        "crane shot": {
          "text": "A shot achieved by mounting the camera on a crane or jib, allowing it to ascend, descend, or arc through the air above the action.",
          "links": [
            {
              "href": "wiki:Crane shot"
            }
          ]
        },
        "handheld camera": {
          "text": "A shooting style in which the operator carries the camera by hand or on the shoulder, producing visible shake and sway that conveys immediacy, instability, or documentary realism.",
          "links": [
            {
              "href": "wiki:Handheld camera"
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
      "id": "cluster-lighting",
      "name": "Lighting design",
      "color": "amber",
      "fact": "Lighting design shapes a scene's tone and the hierarchy of subject and background: three-point lighting uses a key, fill, and back light to separate a subject cleanly and legibly from its setting; chiaroscuro exploits extreme contrast between illuminated and shadowed areas for dramatic or psychological effect; motivated lighting derives its apparent source from a visible or implied fixture within the scene; and low-key lighting withholds fill to build shadow and dread.",
      "terms": [
        "chiaroscuro",
        "three-point lighting",
        "motivated lighting",
        "low-key lighting"
      ],
      "seeds": [
        "chiaroscuro",
        "three-point lighting"
      ],
      "termInfo": {
        "chiaroscuro": {
          "text": "From Italian for 'light-dark': the use of strong contrasts between illuminated and shadowed areas to model form, create atmosphere, or externalize psychological states -- adapted from Renaissance painting into film.",
          "links": [
            {
              "href": "wiki:Chiaroscuro"
            }
          ]
        },
        "three-point lighting": {
          "text": "The standard studio-lighting setup of a key light (primary illumination), fill light (softens shadows cast by the key), and back light (separates subject from background) -- a neutral baseline that cinematographers adapt or subvert.",
          "links": [
            {
              "href": "wiki:Three-point lighting"
            }
          ]
        },
        "motivated lighting": {
          "text": "Lighting whose apparent source is justified by a fixture visible or implied in the scene -- a lamp, a window, a fire -- rather than placed for purely technical reasons.",
          "links": [
            {
              "href": "wiki:Film Lighting"
            }
          ]
        },
        "low-key lighting": {
          "text": "A lighting setup dominated by a key light with minimal or no fill, producing deep shadows and high contrast -- the signature look of film noir and horror.",
          "links": [
            {
              "href": "wiki:Low-key lighting"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Cinematography"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-steadicam",
      "term": "Steadicam",
      "clusters": [
        0,
        1
      ],
      "fact": "The Steadicam's spring-loaded harness and gyroscopically stabilized arm allow the camera to move continuously through space while isolating it from the operator's body movements, producing shots with the spatial range of a tracking shot while preserving enough compositional control to frame action precisely.",
      "info": {
        "text": "A camera-stabilization system worn as a body harness, using a spring arm and gimbal to absorb movement and produce smooth, gliding shots without a dolly track.",
        "links": [
          {
            "href": "wiki:Steadicam"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "framing",
        "tracking shot"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How images are shaped",
    "summary": "Composition, camera movement, and lighting work together to direct attention and create meaning.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Cinematography shapes what viewers see and how they see it. Framing selects what enters the image and what remains outside it. The rule of thirds is one way to organize the frame, while negative space around a subject can suggest isolation or give the eye room to rest. Deep focus keeps objects at different distances sharp, allowing foreground and background to share attention.\n\nA camera can change its view without changing position: a pan rotates horizontally on an axis. A tracking shot moves the camera through space, while a crane shot raises or lowers it. Handheld movement can make the camera's presence feel bodily and immediate. A Steadicam supports a moving camera while reducing the operator's footsteps and sway, making a mobile shot easier to compose.\n\nLighting organizes space and mood too. Three-point lighting combines a key light, fill light, and back light to illuminate and separate a subject. Low-key lighting uses relatively little fill, leaving deep shadows; chiaroscuro emphasizes strong contrasts of light and dark. Motivated lighting appears to come from a source in the scene, such as a lamp or window, even when additional lights help produce the effect. These choices combine: a moving camera can reveal a figure in a pool of light or leave them surrounded by darkness."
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
      "puzzleId": "cinematography",
      "puzzleRevision": "fnv1a32:a85e33e4",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:framing": {
          "x": 498.37,
          "y": 204.29,
          "pinned": false
        },
        "term:deep focus": {
          "x": 440.63,
          "y": 120.77,
          "pinned": false
        },
        "term:rule of thirds": {
          "x": 606.72,
          "y": 240.3,
          "pinned": false
        },
        "term:negative space": {
          "x": 564.06,
          "y": 110.96,
          "pinned": false
        },
        "term:tracking shot": {
          "x": 501.6,
          "y": 419.81,
          "pinned": false
        },
        "term:pan": {
          "x": 513.8,
          "y": 517,
          "pinned": false
        },
        "term:crane shot": {
          "x": 610.04,
          "y": 367.37,
          "pinned": false
        },
        "term:handheld camera": {
          "x": 615.84,
          "y": 493.99,
          "pinned": false
        },
        "term:chiaroscuro": {
          "x": 378.53,
          "y": 408.34,
          "pinned": false
        },
        "term:three-point lighting": {
          "x": 369.99,
          "y": 262.95,
          "pinned": false
        },
        "term:motivated lighting": {
          "x": 243.66,
          "y": 373.23,
          "pinned": false
        },
        "term:low-key lighting": {
          "x": 301.8,
          "y": 517,
          "pinned": false
        },
        "term:Steadicam": {
          "x": 503.6,
          "y": 302.53,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1663.29,
        "score": 1663.2923463238478
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:40:02.790Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "cinematography",
      "puzzleRevision": "fnv1a32:a85e33e4",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 665.72,
          "y": 170.48,
          "pinned": false
        },
        "cluster:1": {
          "x": 665.16,
          "y": 465.72,
          "pinned": false
        },
        "cluster:2": {
          "x": 275.39,
          "y": 319,
          "pinned": true
        }
      },
      "bridges": {
        "term:Steadicam": {
          "x": 810.84,
          "y": 318.37,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "framing",
          "deep focus",
          "rule of thirds",
          "negative space"
        ],
        "cluster:1": [
          "tracking shot",
          "pan",
          "crane shot",
          "handheld camera"
        ],
        "cluster:2": [
          "chiaroscuro",
          "three-point lighting",
          "motivated lighting",
          "low-key lighting"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "deep focus",
          "negative space",
          "rule of thirds",
          "framing"
        ],
        "cluster:1": [
          "crane shot",
          "tracking shot",
          "handheld camera",
          "pan"
        ],
        "cluster:2": [
          "low-key lighting",
          "three-point lighting",
          "motivated lighting",
          "chiaroscuro"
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
        "totalLength": 300.8867312437623
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:39:55.812Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "cinematography",
      "puzzleRevision": "fnv1a32:a85e33e4",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:framing": {
          "x": 552.79,
          "y": 389.28
        },
        "term:deep focus": {
          "x": 792.96,
          "y": 357.23
        },
        "term:rule of thirds": {
          "x": 796.38,
          "y": 484.78
        },
        "term:negative space": {
          "x": 677.3,
          "y": 558.79
        },
        "term:tracking shot": {
          "x": 427.66,
          "y": 380.51
        },
        "term:pan": {
          "x": 266.31,
          "y": 548.59
        },
        "term:crane shot": {
          "x": 182.85,
          "y": 493.92
        },
        "term:handheld camera": {
          "x": 156.4,
          "y": 365.86
        },
        "term:chiaroscuro": {
          "x": 228.84,
          "y": 222.09
        },
        "term:three-point lighting": {
          "x": 139.72,
          "y": 101.85
        },
        "term:motivated lighting": {
          "x": 291.58,
          "y": 22
        },
        "term:low-key lighting": {
          "x": 450.64,
          "y": 25.2
        },
        "term:Steadicam": {
          "x": 500.6,
          "y": 477.43
        },
        "cluster:0": {
          "x": 658.96,
          "y": 412.57
        },
        "cluster:1": {
          "x": 292.88,
          "y": 419.11
        },
        "cluster:2": {
          "x": 350.52,
          "y": 166.21
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T07:39:48.041Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T02:06:24.219Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
