// Generated from content/puzzles/consonance.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "consonance",
  "title": "Consonance",
  "category": "music",
  "info": {
    "text": "Consonance names two different things that happen to share one word: a sensory smoothness produced by how sound waves interact, and a harmonic classification that itself splits into two rules -- perfect consonances restricted in parallel motion, imperfect consonances freely doubled.",
    "links": [
      {
        "href": "https://openmusictheory.github.io/intervals.html",
        "label": "Intervals and dyads"
      },
      {
        "href": "https://doi.org/10.3758/s13423-021-02033-5",
        "label": "Research on perceptual consonance"
      }
    ],
    "citations": [
      {
        "title": "Intervals and dyads",
        "publisher": "Open Music Theory / Hybrid Pedagogy Publishing",
        "year": "2022",
        "url": "https://openmusictheory.github.io/intervals.html"
      },
      {
        "title": "Register impacts perceptual consonance through roughness and sharpness",
        "author": "Tuomas Eerola and Imre Lahdelma",
        "publisher": "Psychonomic Bulletin & Review",
        "year": "2022",
        "pages": "29(3), 800-808",
        "url": "https://doi.org/10.3758/s13423-021-02033-5"
      }
    ]
  },
  "clusters": [
    {
      "id": "sensory-cues",
      "name": "Sensory cues",
      "color": "teal",
      "fact": "Sensory consonance tracks properties of interacting sound: harmonic alignment and separation beyond a critical bandwidth reduce interference, while nearby components that fall inside it can still beat or create roughness.",
      "terms": [
        "beating",
        "roughness",
        "harmonicity",
        "critical bandwidth"
      ],
      "seeds": [
        "beating",
        "roughness"
      ],
      "termInfo": {
        "beating": {
          "text": "A periodic swelling and fading heard when two close frequencies alternately reinforce and cancel one another."
        },
        "roughness": {
          "text": "A rapid, harsh-sounding fluctuation produced when nearby spectral components interfere and are not cleanly resolved."
        },
        "harmonicity": {
          "text": "How closely a sound's spectrum fits a single harmonic series; stronger alignment can help pitches fuse into a more consonant whole."
        },
        "critical bandwidth": {
          "text": "A frequency span associated with one auditory filter. Components inside it interact strongly and can produce beating or roughness."
        }
      },
      "info": {
        "text": "What the ear receives before a musical style interprets the result.",
        "links": [
          {
            "href": "https://doi.org/10.3758/s13423-021-02033-5",
            "label": "Perceptual consonance research"
          }
        ]
      }
    },
    {
      "id": "perfect-consonances",
      "name": "Perfect consonances",
      "color": "blue",
      "fact": "In common-practice classification, the unison, octave, and perfect fifth are the perfect consonances: maximally stable and freely repeated, but restricted in parallel motion -- a run of parallel fifths or octaves is forbidden in strict voice-leading.",
      "terms": [
        "octave",
        "perfect fifth",
        "unison"
      ],
      "seeds": [
        "octave",
        "perfect fifth"
      ],
      "termInfo": {
        "octave": {
          "text": "A perfect interval spanning twelve semitones; in just intonation its upper frequency is twice the lower one."
        },
        "perfect fifth": {
          "text": "A seven-semitone perfect interval; its simple just-intonation ratio is 3:2."
        },
        "unison": {
          "text": "Two notes at the same pitch, classified as the perfect first (P1) when treated as an interval."
        }
      },
      "info": {
        "text": "Perfect intervals: maximally stable, but restricted in parallel motion.",
        "links": [
          {
            "href": "https://openmusictheory.github.io/intervals.html",
            "label": "Interval classification"
          }
        ]
      }
    },
    {
      "id": "imperfect-consonances",
      "name": "Imperfect consonances",
      "color": "olive",
      "fact": "Major and minor thirds and sixths are the imperfect consonances: consonant like perfect intervals, but treated more freely -- they may be doubled and repeated in succession, giving triads their characteristic sonority.",
      "terms": [
        "major third",
        "major sixth",
        "minor third",
        "minor sixth"
      ],
      "seeds": [
        "major third",
        "major sixth"
      ],
      "termInfo": {
        "major third": {
          "text": "A four-semitone imperfect consonance, used more freely than perfect consonances in strict harmonic voice-leading."
        },
        "minor third": {
          "text": "A three-semitone imperfect consonance; stacked with a major third it builds the two basic triad qualities, major and minor."
        },
        "major sixth": {
          "text": "A nine-semitone imperfect consonance; the inversion of a minor third, with a simple 5:3 just-intonation ratio."
        },
        "minor sixth": {
          "text": "An eight-semitone imperfect consonance; the inversion of a major third, with a simple 8:5 just-intonation ratio."
        }
      },
      "info": {
        "text": "Imperfect intervals: consonant, but used more freely than perfect consonances.",
        "links": [
          {
            "href": "https://openmusictheory.github.io/intervals.html",
            "label": "Interval classification"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "simple-ratio",
      "term": "simple ratio",
      "clusters": [
        0,
        1
      ],
      "fact": "Perfect consonances have the simplest whole-number frequency ratios of any common interval -- the perfect fifth's 3:2 -- which is exactly what produces strong harmonicity, the close alignment of a sound's spectrum with a single harmonic series.",
      "info": {
        "text": "The acoustic reason perfect intervals sound maximally fused, not just a label for it."
      },
      "relationKind": "foundation",
      "idealTerms": [
        "harmonicity",
        "perfect fifth"
      ]
    },
    {
      "id": "tempered-mistuning",
      "term": "tempered mistuning",
      "clusters": [
        0,
        2
      ],
      "fact": "Equal-tempered major thirds are tuned noticeably wider than the simple 5:4 just-intonation ratio and audibly beat -- the textbook case of a term classified consonant that still measurably beats; piano tuners use exactly that beat to check equal temperament.",
      "info": {
        "text": "Sensory roughness shows up even on the 'consonant' side of the classification, without contradicting it."
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "beating",
        "major third"
      ]
    }
  ],
  "lenses": [
    {
      "id": "inside-one-auditory-filter",
      "prompt": "Which terms describe what happens when nearby frequency components are too close for the ear to resolve cleanly?",
      "explanation": "A critical bandwidth marks the relevant frequency region; components within it can interfere, producing beating or, at faster rates, roughness. Harmonicity instead asks how well the whole spectrum fits a harmonic series.",
      "targets": [
        "critical bandwidth",
        "beating",
        "roughness"
      ],
      "reasons": {
        "critical bandwidth": "It names the auditory frequency span within which components strongly interact.",
        "beating": "It is the slower audible fluctuation created by nearby frequencies.",
        "roughness": "It is the harsher sensation associated with faster unresolved interaction."
      }
    },
    {
      "id": "consonant-but-imperfect",
      "prompt": "Which terms show that a 'consonant' interval can still be sensorially imperfect?",
      "explanation": "The major third is classified an imperfect consonance in harmonic theory, but equal temperament tunes it wide of the simple 5:4 just ratio, producing an audible beat -- the same beating that names the sensory-cues term. Classification and sensation diverge on this one interval.",
      "targets": [
        "major third",
        "beating",
        "tempered mistuning"
      ],
      "reasons": {
        "major third": "The interval classified consonant despite measurable impurity.",
        "beating": "The audible fluctuation produced by the tempering error.",
        "tempered mistuning": "The bridge concept naming why the two other terms connect."
      }
    }
  ],
  "lensMode": "sequential",
  "learningIntroduction": {
    "requirement": "optional",
    "content": {
      "mediaType": "text/markdown",
      "text": "Consonance names two different things that happen to share one word. One is a sensation: some combinations of sound feel smooth because of how their frequencies interact in the ear, well before any musical convention gets involved. The other is a classification: Western tonal theory sorts certain intervals into 'perfect' and 'imperfect' consonances based on centuries of compositional practice, not directly on how smooth they sound. The two usually agree, but not always -- an interval can be classified consonant by the rules of harmony while still producing a measurable acoustic beat."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude Code (Sonnet 5)",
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
      "puzzleId": "consonance",
      "puzzleRevision": "fnv1a32:24253eaf",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:beating": {
          "x": 239.49,
          "y": 111.28,
          "pinned": false
        },
        "term:roughness": {
          "x": 165.65,
          "y": 46.25,
          "pinned": false
        },
        "term:harmonicity": {
          "x": 295.74,
          "y": 23,
          "pinned": false
        },
        "term:critical bandwidth": {
          "x": 129.53,
          "y": 174.3,
          "pinned": false
        },
        "term:octave": {
          "x": 599.1,
          "y": 184.43,
          "pinned": false
        },
        "term:perfect fifth": {
          "x": 512.41,
          "y": 120.29,
          "pinned": false
        },
        "term:unison": {
          "x": 524.85,
          "y": 227.41,
          "pinned": false
        },
        "term:major third": {
          "x": 387.89,
          "y": 320.07,
          "pinned": false
        },
        "term:major sixth": {
          "x": 484.52,
          "y": 386.55,
          "pinned": false
        },
        "term:minor third": {
          "x": 281.99,
          "y": 370.52,
          "pinned": false
        },
        "term:minor sixth": {
          "x": 378.63,
          "y": 437,
          "pinned": false
        },
        "term:simple ratio": {
          "x": 387.06,
          "y": 101.52,
          "pinned": false
        },
        "term:tempered mistuning": {
          "x": 280.58,
          "y": 231.18,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1712.12,
        "score": 1712.124303952767
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:45:49.370Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "consonance",
      "puzzleRevision": "fnv1a32:24253eaf",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 445.55,
          "pinned": false
        },
        "cluster:1": {
          "x": 702.81,
          "y": 254.22,
          "pinned": false
        },
        "cluster:2": {
          "x": 257.19,
          "y": 254.22,
          "pinned": false
        }
      },
      "bridges": {
        "term:simple ratio": {
          "x": 536.25,
          "y": 294.73,
          "pinned": false
        },
        "term:tempered mistuning": {
          "x": 272.51,
          "y": 389.69,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "beating",
          "roughness",
          "harmonicity",
          "critical bandwidth"
        ],
        "cluster:1": [
          "octave",
          "perfect fifth",
          "unison"
        ],
        "cluster:2": [
          "major third",
          "major sixth",
          "minor third",
          "minor sixth"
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
        "totalLength": 232.1543490869093
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:45:52.067Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "consonance",
      "puzzleRevision": "fnv1a32:24253eaf",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:beating": {
          "x": 597.22,
          "y": 334.06
        },
        "term:roughness": {
          "x": 803.89,
          "y": 416.63
        },
        "term:harmonicity": {
          "x": 572.21,
          "y": 473.55
        },
        "term:critical bandwidth": {
          "x": 745.55,
          "y": 540.67
        },
        "term:octave": {
          "x": 216.94,
          "y": 524.33
        },
        "term:perfect fifth": {
          "x": 418.7,
          "y": 483.75
        },
        "term:unison": {
          "x": 158.44,
          "y": 431.69
        },
        "term:major third": {
          "x": 392.33,
          "y": 305.17
        },
        "term:major sixth": {
          "x": 178.46,
          "y": 148.22
        },
        "term:minor third": {
          "x": 240.35,
          "y": 42.03
        },
        "term:minor sixth": {
          "x": 380.83,
          "y": 22
        },
        "term:simple ratio": {
          "x": 493.95,
          "y": 376.84
        },
        "term:tempered mistuning": {
          "x": 515.66,
          "y": 231.96
        },
        "cluster:0": {
          "x": 679.23,
          "y": 410.04
        },
        "cluster:1": {
          "x": 286.76,
          "y": 406.68
        },
        "cluster:2": {
          "x": 330.26,
          "y": 165.61
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:45:54.646Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:45:46.736Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
