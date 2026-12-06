// Generated from content/puzzles/fundamental-forces.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "fundamental-forces",
  "title": "Fundamental forces of physics",
  "category": "science",
  "info": {
    "citations": [
      {
        "title": "The Standard Model",
        "author": "CERN",
        "url": "https://home.web.cern.ch/science/physics/standard-model"
      },
      {
        "title": "What Is the Electroweak Force?",
        "author": "CMS Collaboration",
        "publisher": "CERN",
        "url": "https://cms.cern/news/what-is-the-electroweak-force/"
      },
      {
        "title": "An Introduction to Particle Physics and the Standard Model",
        "author": "Mann, Robert",
        "publisher": "CRC Press",
        "year": "2021",
        "pages": "Chapter 23",
        "url": "https://doi.org/10.1201/9781420083002"
      }
    ]
  },
  "clusters": [
    {
      "id": "gravity",
      "name": "Gravity",
      "color": "teal",
      "fact": "Gravity is very weak between individual particles. Its long range and the combined effect of large amounts of matter make it dominant in many astronomical systems.",
      "terms": [
        "mass",
        "spacetime curvature",
        "universal attraction",
        "escape velocity"
      ],
      "seeds": [
        "mass",
        "spacetime curvature"
      ],
      "termInfo": {
        "mass": {
          "links": [
            {
              "href": "wiki:Mass"
            }
          ]
        },
        "spacetime curvature": {
          "links": [
            {
              "href": "wiki:Curved spacetime"
            }
          ]
        },
        "universal attraction": {
          "text": "Newton's own term for gravity: the idea that every mass pulls on every other mass, without exception.",
          "links": [
            {
              "href": "wiki:Newton's law of universal gravitation"
            }
          ]
        },
        "escape velocity": {
          "links": [
            {
              "href": "wiki:Escape velocity"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Gravity"
          }
        ]
      }
    },
    {
      "id": "electromagnetism",
      "name": "Electromagnetism",
      "color": "blue",
      "fact": "Electromagnetism acts on electric charge and describes light and other electromagnetic radiation. It helps explain phenomena from lightning to chemical bonding.",
      "terms": [
        "electric charge",
        "photon",
        "magnetic field",
        "Coulomb's law"
      ],
      "seeds": [
        "electric charge",
        "photon"
      ],
      "termInfo": {
        "electric charge": {
          "links": [
            {
              "href": "wiki:Electric charge"
            }
          ]
        },
        "photon": {
          "links": [
            {
              "href": "wiki:Photon"
            }
          ]
        },
        "magnetic field": {
          "links": [
            {
              "href": "wiki:Magnetic field"
            }
          ]
        },
        "Coulomb's law": {
          "text": "The law describing the force between two electric charges — stronger when the charges are larger, weaker as the distance between them grows.",
          "links": [
            {
              "href": "wiki:Coulomb's law"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Electromagnetism"
          }
        ]
      }
    },
    {
      "id": "strong-nuclear-force",
      "name": "Strong nuclear force",
      "color": "amber",
      "fact": "The strong interaction binds quarks into protons and neutrons. A residual strong attraction between nucleons helps bind nuclei despite the electric repulsion between protons.",
      "terms": [
        "quarks",
        "gluons",
        "nuclear binding energy",
        "confinement"
      ],
      "seeds": [
        "quarks",
        "gluons"
      ],
      "termInfo": {
        "quarks": {
          "links": [
            {
              "href": "wiki:Quark"
            }
          ]
        },
        "gluons": {
          "links": [
            {
              "href": "wiki:Gluon"
            }
          ]
        },
        "nuclear binding energy": {
          "links": [
            {
              "href": "wiki:Nuclear binding energy"
            }
          ]
        },
        "confinement": {
          "text": "The rule that quarks are never observed alone — the strong force grows stronger with distance, permanently trapping them inside particles like protons.",
          "links": [
            {
              "href": "wiki:Color confinement"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Strong interaction"
          }
        ]
      }
    },
    {
      "id": "weak-nuclear-force",
      "name": "Weak nuclear force",
      "color": "magenta",
      "fact": "The weak interaction can change particle flavor. It governs beta decay, one kind of radioactive decay, and can also act on particles outside a nucleus.",
      "terms": [
        "beta decay",
        "neutrino",
        "radioactive decay",
        "flavor change"
      ],
      "seeds": [
        "beta decay",
        "neutrino"
      ],
      "termInfo": {
        "beta decay": {
          "links": [
            {
              "href": "wiki:Beta decay"
            }
          ]
        },
        "neutrino": {
          "links": [
            {
              "href": "wiki:Neutrino"
            }
          ]
        },
        "radioactive decay": {
          "links": [
            {
              "href": "wiki:Radioactive decay"
            }
          ]
        },
        "flavor change": {
          "text": "In particle physics, a quark or lepton transforming into a different type (\"flavor\") of itself — exactly what the weak force alone can make happen.",
          "links": [
            {
              "href": "wiki:Flavour (particle physics)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Weak interaction"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "field",
      "term": "field",
      "clusters": [
        0,
        1
      ],
      "fact": "Gravity and electromagnetism can both be described by classical fields with long-range effects. The weak interaction and the residual strong attraction between nucleons act over much shorter distances.",
      "info": {
        "text": "A quantity with a value at every point in space — how forces like gravity and electromagnetism are classically described as reaching across distance.",
        "links": [
          {
            "href": "wiki:Field (physics)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "spacetime curvature",
        "magnetic field"
      ]
    },
    {
      "id": "the-atomic-nucleus",
      "term": "the atomic nucleus",
      "clusters": [
        2,
        3
      ],
      "fact": "In a nucleus, the residual strong attraction helps bind nucleons. In beta decay, the weak interaction can change a neutron or proton and thereby change the composition of the nucleus.",
      "info": {
        "text": "The dense core of protons and neutrons at the center of an atom.",
        "links": [
          {
            "href": "wiki:Atomic nucleus"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "nuclear binding energy",
        "radioactive decay"
      ]
    },
    {
      "id": "electroweak-unification",
      "term": "electroweak unification",
      "clusters": [
        1,
        3
      ],
      "fact": "The Standard Model describes electromagnetism and the weak interaction within a common electroweak theory. Symmetry breaking helps explain their very different behavior at ordinary energies.",
      "info": {
        "links": [
          {
            "href": "wiki:Electroweak interaction"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "photon",
        "flavor change"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Four interactions at different scales",
    "summary": "Follow gravity, electromagnetism, and the nuclear interactions from planets to particle transformations.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A satellite stays in orbit, an atom holds on to its electrons, a nucleus binds together, and an unstable particle changes identity. Each example brings a different fundamental interaction into view.\r\n\r\n**Gravity** governs the motion of planets and satellites. In Newton’s description, the attraction of ordinary masses extends to great distances. General relativity describes gravity through **spacetime curvature**. A body’s **escape velocity** is the minimum launch speed needed to escape its gravitational pull in an idealized case with no further propulsion or drag.\r\n\r\n**Electromagnetism** acts on electric charge. **Coulomb’s law** describes the electric force between stationary point charges. Charges of the same sign repel and opposite signs attract. Electric and magnetic fields are related aspects of electromagnetism. The **photon** is its quantum. Electromagnetic interactions help account for the structure of atoms and chemical bonds.\r\n\r\nThe **strong interaction** binds quarks into protons and neutrons. **Gluons** mediate it, and **confinement** describes why free quarks are absent under ordinary conditions. A residual strong interaction between protons and neutrons helps bind the nucleus despite repulsion between protons. **Nuclear binding energy** is the energy needed to separate a bound nucleus into its nucleons.\r\n\r\nThe **weak interaction** can change particle identity, or **flavor**. In one form of **beta decay**, a neutron becomes a proton and emits an electron and an electron antineutrino. This can happen to a free neutron as well as in some nuclei. Electromagnetism and the weak interaction share an underlying **electroweak** theory. At ordinary energies the weak interaction has very short range, while electromagnetic fields can extend over much larger distances."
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
      "puzzleId": "fundamental-forces",
      "puzzleRevision": "fnv1a32:90bac402",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:mass": {
          "x": 889.77,
          "y": 447.01,
          "pinned": false
        },
        "term:spacetime curvature": {
          "x": 878.15,
          "y": 327.13,
          "pinned": false
        },
        "term:universal attraction": {
          "x": 766.53,
          "y": 456.47,
          "pinned": false
        },
        "term:escape velocity": {
          "x": 890.49,
          "y": 554.84,
          "pinned": false
        },
        "term:electric charge": {
          "x": 618.53,
          "y": 280,
          "pinned": false
        },
        "term:photon": {
          "x": 521.11,
          "y": 220.52,
          "pinned": false
        },
        "term:magnetic field": {
          "x": 724.05,
          "y": 188.98,
          "pinned": false
        },
        "term:Coulomb's law": {
          "x": 598.38,
          "y": 145.29,
          "pinned": false
        },
        "term:quarks": {
          "x": 311.73,
          "y": 597,
          "pinned": false
        },
        "term:gluons": {
          "x": 227.09,
          "y": 583.1,
          "pinned": false
        },
        "term:nuclear binding energy": {
          "x": 290.56,
          "y": 462.6,
          "pinned": false
        },
        "term:confinement": {
          "x": 406.54,
          "y": 560.74,
          "pinned": false
        },
        "term:beta decay": {
          "x": 143.3,
          "y": 39.68,
          "pinned": false
        },
        "term:neutrino": {
          "x": 55.07,
          "y": 96.06,
          "pinned": false
        },
        "term:radioactive decay": {
          "x": 156.5,
          "y": 172.07,
          "pinned": false
        },
        "term:flavor change": {
          "x": 259.01,
          "y": 73.1,
          "pinned": false
        },
        "term:field": {
          "x": 829.02,
          "y": 213.72,
          "pinned": false
        },
        "term:the atomic nucleus": {
          "x": 179.52,
          "y": 328.63,
          "pinned": false
        },
        "term:electroweak unification": {
          "x": 400.81,
          "y": 150.18,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2712.61,
        "score": 2712.6135815352145
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:25:27.948Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "fundamental-forces",
      "puzzleRevision": "fnv1a32:90bac402",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 805.14,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 569.6,
          "pinned": false
        },
        "cluster:2": {
          "x": 244.86,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 226.4,
          "pinned": false
        }
      },
      "bridges": {
        "term:field": {
          "x": 684.97,
          "y": 531.84,
          "pinned": false
        },
        "term:the atomic nucleus": {
          "x": 311.39,
          "y": 238.66,
          "pinned": false
        },
        "term:electroweak unification": {
          "x": 525,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "mass",
          "spacetime curvature",
          "universal attraction",
          "escape velocity"
        ],
        "cluster:1": [
          "electric charge",
          "photon",
          "magnetic field",
          "Coulomb's law"
        ],
        "cluster:2": [
          "quarks",
          "gluons",
          "nuclear binding energy",
          "confinement"
        ],
        "cluster:3": [
          "beta decay",
          "neutrino",
          "radioactive decay",
          "flavor change"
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
        "totalLength": 303.69097116889156
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:25:30.576Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "fundamental-forces",
      "puzzleRevision": "fnv1a32:90bac402",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:mass": {
          "x": 324.81,
          "y": 23.84
        },
        "term:spacetime curvature": {
          "x": 545.02,
          "y": 169.33
        },
        "term:universal attraction": {
          "x": 452.38,
          "y": 22
        },
        "term:escape velocity": {
          "x": 614.6,
          "y": 22
        },
        "term:electric charge": {
          "x": 841.79,
          "y": 234.79
        },
        "term:photon": {
          "x": 617.66,
          "y": 284.77
        },
        "term:magnetic field": {
          "x": 699.67,
          "y": 189.37
        },
        "term:Coulomb's law": {
          "x": 863.09,
          "y": 383.05
        },
        "term:quarks": {
          "x": 128.78,
          "y": 382.27
        },
        "term:gluons": {
          "x": 103.54,
          "y": 296.11
        },
        "term:nuclear binding energy": {
          "x": 232.57,
          "y": 476.39
        },
        "term:confinement": {
          "x": 144.65,
          "y": 174.69
        },
        "term:beta decay": {
          "x": 628.15,
          "y": 598
        },
        "term:neutrino": {
          "x": 355.81,
          "y": 598
        },
        "term:radioactive decay": {
          "x": 404.3,
          "y": 444.34
        },
        "term:flavor change": {
          "x": 721.14,
          "y": 515.6
        },
        "term:field": {
          "x": 532.19,
          "y": 295.99
        },
        "term:the atomic nucleus": {
          "x": 408.74,
          "y": 282.31
        },
        "term:electroweak unification": {
          "x": 581.49,
          "y": 427.04
        },
        "cluster:0": {
          "x": 411.3,
          "y": 151.59
        },
        "cluster:1": {
          "x": 728.84,
          "y": 332.9
        },
        "cluster:2": {
          "x": 237.33,
          "y": 292.14
        },
        "cluster:3": {
          "x": 488.87,
          "y": 582.73
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:25:33.326Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:25:25.547Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
