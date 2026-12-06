// Generated from content/puzzles/light-wave-and-particle-evidence.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "light-wave-and-particle-evidence",
  "title": "Light: wave and particle evidence",
  "category": "physics",
  "info": {
    "text": "Classical wave and particle models make different predictions. Light needs both descriptions: interference and diffraction reveal phase-sensitive wave behavior, while photoelectric and Compton experiments reveal discrete transfers of energy and momentum.",
    "links": [
      {
        "href": "https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves",
        "label": "Interference of waves"
      },
      {
        "href": "https://openstax.org/books/university-physics-volume-3/pages/6-6-wave-particle-duality",
        "label": "Wave-particle duality"
      },
      {
        "href": "https://www.feynmanlectures.caltech.edu/I_37.html",
        "label": "Feynman: Quantum Behavior"
      }
    ],
    "citations": [
      {
        "title": "16.5 Interference of Waves",
        "author": "William Moebs, Samuel J. Ling, and Jeff Sanny",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves"
      },
      {
        "title": "6.6 Wave-Particle Duality",
        "author": "Samuel J. Ling and Jeff Sanny",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/university-physics-volume-3/pages/6-6-wave-particle-duality"
      },
      {
        "title": "The Feynman Lectures on Physics, Vol. I, Ch. 37: Quantum Behavior",
        "author": "Richard P. Feynman",
        "publisher": "California Institute of Technology",
        "url": "https://www.feynmanlectures.caltech.edu/I_37.html"
      }
    ]
  },
  "clusters": [
    {
      "id": "wave-patterns",
      "name": "Wave patterns",
      "color": "teal",
      "fact": "A classical wave is described by frequency and amplitude, while phase and superposition determine whether overlapping waves reinforce, cancel, or form interference and diffraction patterns.",
      "terms": [
        "frequency",
        "amplitude",
        "phase",
        "superposition",
        "interference",
        "diffraction"
      ],
      "seeds": [
        "frequency",
        "amplitude"
      ],
      "termInfo": {
        "frequency": {
          "text": "The number of wave cycles passing a point per unit time, measured in hertz."
        },
        "amplitude": {
          "text": "The maximum size of a wave’s oscillation. Wave intensity commonly depends on the square of amplitude."
        },
        "phase": {
          "text": "A wave’s position within its cycle. Relative phase determines whether overlapping waves reinforce or cancel."
        },
        "superposition": {
          "text": "The rule that overlapping wave disturbances add to produce a resultant wave."
        },
        "interference": {
          "text": "The reinforcement or cancellation produced when superposed waves have particular phase relationships."
        },
        "diffraction": {
          "text": "The spreading of a wave around an obstacle or through an opening, especially when the opening is comparable to its wavelength."
        }
      },
      "info": {
        "text": "Quantities and rules for distributed disturbances whose overlapping contributions can reinforce or cancel.",
        "links": [
          {
            "href": "https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves",
            "label": "OpenStax wave interference"
          }
        ]
      }
    },
    {
      "id": "particle-model",
      "name": "Particle model",
      "color": "blue",
      "fact": "A classical point particle occupies a position, follows a trajectory, and changes its motion through localized interactions such as collisions.",
      "terms": [
        "position",
        "collision",
        "trajectory",
        "point particle"
      ],
      "seeds": [
        "position",
        "collision"
      ],
      "termInfo": {
        "position": {
          "text": "The coordinates locating a particle at a particular time in a classical description."
        },
        "collision": {
          "text": "A localized interaction in which particles exchange energy and momentum."
        },
        "trajectory": {
          "text": "The continuous path traced by a classical particle’s position over time."
        },
        "point particle": {
          "text": "An idealized object with no spatial extent, concentrating properties such as mass or charge at one position."
        }
      },
      "info": {
        "text": "The classical ideal of a localized object following a definite path through interactions."
      }
    },
    {
      "id": "light-evidence",
      "name": "Evidence from light",
      "color": "amber",
      "fact": "Young’s double-slit experiment and Maxwell’s electromagnetic wave theory establish light’s wave behavior, while the photoelectric effect, its threshold frequency, and Compton scattering require energy and momentum carried by photons.",
      "terms": [
        "photon",
        "photoelectric effect",
        "electromagnetic wave",
        "Young double-slit experiment",
        "threshold frequency",
        "Compton scattering"
      ],
      "seeds": [
        "photon",
        "photoelectric effect"
      ],
      "termInfo": {
        "photon": {
          "text": "A quantum of electromagnetic radiation with energy E = hf and momentum p = h/λ."
        },
        "photoelectric effect": {
          "text": "The emission of electrons from a material struck by light; electron energy depends on light frequency rather than intensity alone."
        },
        "electromagnetic wave": {
          "text": "A propagating pattern of coupled electric and magnetic fields, the classical wave description of light."
        },
        "Young double-slit experiment": {
          "text": "Light passing through two slits produces alternating bright and dark fringes characteristic of interference."
        },
        "threshold frequency": {
          "text": "The minimum light frequency required to eject electrons from a given material, regardless of how intense lower-frequency light is."
        },
        "Compton scattering": {
          "text": "X-rays scattered by electrons change wavelength as expected from a collision conserving photon energy and momentum."
        }
      },
      "info": {
        "text": "Experiments that make either a wave-only or particle-only classical account of light incomplete.",
        "links": [
          {
            "href": "https://openstax.org/books/university-physics-volume-3/pages/6-6-wave-particle-duality",
            "label": "OpenStax wave-particle duality"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "interference-pattern",
      "term": "interference pattern",
      "clusters": [
        0,
        2
      ],
      "fact": "Phase-sensitive superposition predicts the bright and dark fringes produced when light passes through Young’s two slits.",
      "info": {
        "text": "A spatial distribution of alternating maxima and minima produced by constructive and destructive interference.",
        "links": [
          {
            "href": "https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves",
            "label": "Interference patterns"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "interference",
        "Young double-slit experiment"
      ]
    },
    {
      "id": "discrete-transfer",
      "term": "discrete transfer",
      "clusters": [
        1,
        2
      ],
      "fact": "The photoelectric and Compton effects treat light–matter interaction as localized transfers of energy and momentum carried by photons.",
      "info": {
        "text": "One localized interaction exchanges a photon-sized amount of energy and momentum rather than drawing continuously from a classical wave."
      },
      "relationKind": "foundation",
      "idealTerms": [
        "collision",
        "photon"
      ]
    }
  ],
  "lenses": [
    {
      "id": "rule-and-result",
      "prompt": "Which terms name the rule for adding overlapping waves and the resulting reinforcement or cancellation?",
      "explanation": "Superposition is the addition rule; interference is the reinforcement or cancellation that results. Phase controls which result occurs but is neither the rule nor the result.",
      "targets": [
        "superposition",
        "interference"
      ],
      "reasons": {
        "superposition": "It is the rule that adds overlapping wave contributions.",
        "interference": "It is the observable reinforcement or cancellation produced by that addition."
      }
    },
    {
      "id": "wave-only-fails",
      "prompt": "Which observations specifically contradict a classical wave-only account of light’s energy transfer?",
      "explanation": "The photoelectric effect includes a threshold frequency and links emitted-electron energy to light frequency, while Compton scattering behaves like a photon–electron collision. Young’s experiment and electromagnetic-wave theory instead support the wave description.",
      "targets": [
        "photoelectric effect",
        "threshold frequency",
        "Compton scattering"
      ],
      "reasons": {
        "photoelectric effect": "Its immediate, frequency-dependent electron emission requires quantized light energy.",
        "threshold frequency": "Below this frequency, greater classical intensity still cannot eject electrons.",
        "Compton scattering": "Its wavelength shift follows energy-and-momentum conservation for photon collisions."
      }
    }
  ],
  "lensMode": "sequential",
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Why light needs two descriptions",
    "summary": "Relate classical wave and particle predictions to the experiments that reveal light’s quantum behavior.",
    "estimatedMinutes": 1,
    "content": {
      "mediaType": "text/markdown",
      "text": "Physicists distinguish models by the predictions they make. A classical wave spreads, overlaps, and produces interference or diffraction; a classical particle follows a localized path and exchanges energy and momentum in collisions.\n\nLight does not fit either classical picture by itself. Interference reveals phase-sensitive wave behavior, while photoelectric and Compton experiments reveal energy and momentum transferred in photon-sized amounts. The learning objective is to connect each description to the evidence it explains—and to recognize where that description alone fails."
    }
  },
  "provenance": {
    "collaboration": "aiPrimary",
    "contributors": [
      {
        "name": "Codex (GPT-5.6 Sol)"
      },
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
      "puzzleId": "light-wave-and-particle-evidence",
      "puzzleRevision": "fnv1a32:024d4679",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:frequency": {
          "x": 671.48,
          "y": 146.15,
          "pinned": false
        },
        "term:amplitude": {
          "x": 566.8,
          "y": 147.06,
          "pinned": false
        },
        "term:phase": {
          "x": 715.3,
          "y": 65.15,
          "pinned": false
        },
        "term:superposition": {
          "x": 788.6,
          "y": 139.91,
          "pinned": false
        },
        "term:interference": {
          "x": 722.68,
          "y": 248.17,
          "pinned": false
        },
        "term:diffraction": {
          "x": 618.28,
          "y": 48.73,
          "pinned": false
        },
        "term:position": {
          "x": 523.44,
          "y": 418.31,
          "pinned": false
        },
        "term:collision": {
          "x": 451.29,
          "y": 489.76,
          "pinned": false
        },
        "term:trajectory": {
          "x": 555.37,
          "y": 518.03,
          "pinned": false
        },
        "term:point particle": {
          "x": 640.32,
          "y": 428.26,
          "pinned": false
        },
        "term:photon": {
          "x": 251.94,
          "y": 176.51,
          "pinned": false
        },
        "term:photoelectric effect": {
          "x": 125.03,
          "y": 148.9,
          "pinned": false
        },
        "term:electromagnetic wave": {
          "x": 85,
          "y": 318.22,
          "pinned": false
        },
        "term:Young double-slit experiment": {
          "x": 406.77,
          "y": 185.4,
          "pinned": false
        },
        "term:threshold frequency": {
          "x": 264.62,
          "y": 50.39,
          "pinned": false
        },
        "term:Compton scattering": {
          "x": 251.69,
          "y": 300.1,
          "pinned": false
        },
        "term:interference pattern": {
          "x": 578.75,
          "y": 285.9,
          "pinned": false
        },
        "term:discrete transfer": {
          "x": 391.35,
          "y": 374.52,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2673.2,
        "score": 2673.1968124822583
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:43:31.698Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "light-wave-and-particle-evidence",
      "puzzleRevision": "fnv1a32:024d4679",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 267.3,
          "y": 310.58,
          "pinned": false
        },
        "cluster:1": {
          "x": 782.7,
          "y": 310.58,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 572.83,
          "pinned": false
        }
      },
      "bridges": {
        "term:interference pattern": {
          "x": 270.5,
          "y": 493.75,
          "pinned": false
        },
        "term:discrete transfer": {
          "x": 580.31,
          "y": 368.17,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "frequency",
          "amplitude",
          "phase",
          "superposition",
          "interference",
          "diffraction"
        ],
        "cluster:1": [
          "position",
          "collision",
          "trajectory",
          "point particle"
        ],
        "cluster:2": [
          "photon",
          "photoelectric effect",
          "electromagnetic wave",
          "Young double-slit experiment",
          "threshold frequency",
          "Compton scattering"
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
        "totalLength": 250.27915809878652
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:43:34.019Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "light-wave-and-particle-evidence",
      "puzzleRevision": "fnv1a32:024d4679",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:frequency": {
          "x": 270.6,
          "y": 22
        },
        "term:amplitude": {
          "x": 379.37,
          "y": 22
        },
        "term:phase": {
          "x": 475.26,
          "y": 22
        },
        "term:superposition": {
          "x": 583.91,
          "y": 22
        },
        "term:interference": {
          "x": 324.24,
          "y": 126.34
        },
        "term:diffraction": {
          "x": 670.62,
          "y": 115.32
        },
        "term:position": {
          "x": 793.88,
          "y": 371.57
        },
        "term:collision": {
          "x": 560.42,
          "y": 371.47
        },
        "term:trajectory": {
          "x": 789.85,
          "y": 480.2
        },
        "term:point particle": {
          "x": 688.14,
          "y": 557.25
        },
        "term:photon": {
          "x": 382.11,
          "y": 454.13
        },
        "term:photoelectric effect": {
          "x": 340.37,
          "y": 598
        },
        "term:electromagnetic wave": {
          "x": 162.23,
          "y": 597.59
        },
        "term:Young double-slit experiment": {
          "x": 381.06,
          "y": 295
        },
        "term:threshold frequency": {
          "x": 79.95,
          "y": 443.17
        },
        "term:Compton scattering": {
          "x": 169.54,
          "y": 300.27
        },
        "term:interference pattern": {
          "x": 573.08,
          "y": 228.73
        },
        "term:discrete transfer": {
          "x": 500.8,
          "y": 491.16
        },
        "cluster:0": {
          "x": 454.99,
          "y": 126.87
        },
        "cluster:1": {
          "x": 675.95,
          "y": 417.58
        },
        "cluster:2": {
          "x": 251.61,
          "y": 447.49
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:43:36.927Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:43:28.703Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
