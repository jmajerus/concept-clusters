// Generated from content/puzzles/signals-and-regulation-in-the-body.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "signals-and-regulation-in-the-body",
  "title": "Signals and regulation in the body",
  "category": "physiology-medicine",
  "info": {
    "text": "Nervous, endocrine, and immune systems use distinct signals and pathways, yet all depend on selective recognition, communication, and regulated cellular responses.",
    "links": [
      {
        "href": "wiki:Cell signaling"
      }
    ],
    "citations": [
      {
        "title": "Communication Between Neurons",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-5-communication-between-neurons"
      },
      {
        "title": "Hormones",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-2-hormones"
      },
      {
        "title": "The Adaptive Immune Response: T Lymphocytes and Their Functional Types",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-3-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types"
      },
      {
        "title": "The Adaptive Immune Response: B-Lymphocytes and Antibodies",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies"
      }
    ]
  },
  "clusters": [
    {
      "id": "nervous-signaling",
      "name": "Nervous signaling",
      "color": "teal",
      "fact": "Neurons transmit electrical changes along their membranes and use neurotransmitters at synapses to influence nearby neurons, muscles, or glands rapidly and selectively.",
      "terms": [
        "neuron",
        "action potential",
        "synapse",
        "neurotransmitter"
      ],
      "seeds": [
        "neuron",
        "synapse"
      ],
      "termInfo": {
        "neuron": {
          "text": "A specialized cell that receives, processes, and transmits information through electrical and chemical signals.",
          "links": [
            {
              "href": "wiki:Neuron"
            }
          ]
        },
        "action potential": {
          "text": "A rapid, self-propagating change in membrane voltage used to carry information along excitable cells.",
          "links": [
            {
              "href": "wiki:Action potential"
            }
          ]
        },
        "synapse": {
          "text": "A junction where a neuron communicates with another cell, usually through a chemical transmitter or direct electrical coupling.",
          "links": [
            {
              "href": "wiki:Synapse"
            }
          ]
        },
        "neurotransmitter": {
          "text": "A chemical released by a neuron that binds receptors on a nearby target cell.",
          "links": [
            {
              "href": "wiki:Neurotransmitter"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Nervous system"
          }
        ]
      }
    },
    {
      "id": "endocrine-signaling",
      "name": "Endocrine signaling",
      "color": "blue",
      "fact": "Endocrine cells secrete hormones that travel through extracellular fluid and often blood, but only target cells with suitable receptors and response machinery react.",
      "terms": [
        "endocrine gland",
        "hormone",
        "bloodstream",
        "target cell"
      ],
      "seeds": [
        "endocrine gland",
        "hormone"
      ],
      "termInfo": {
        "endocrine gland": {
          "text": "A ductless gland that releases hormones into surrounding fluid and the circulation.",
          "links": [
            {
              "href": "wiki:Endocrine gland"
            }
          ]
        },
        "hormone": {
          "text": "A signaling molecule produced by cells or glands that regulates activity in target cells.",
          "links": [
            {
              "href": "wiki:Hormone"
            }
          ]
        },
        "bloodstream": {
          "text": "The circulating blood through which many hormones, immune molecules, nutrients, and cells are transported.",
          "links": [
            {
              "href": "wiki:Blood"
            }
          ]
        },
        "target cell": {
          "text": "A cell able to respond to a particular signal because it expresses the relevant receptor and downstream machinery.",
          "links": [
            {
              "href": "wiki:Cell signaling"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Endocrine system"
          }
        ]
      }
    },
    {
      "id": "immune-signaling",
      "name": "Immune signaling",
      "color": "amber",
      "fact": "Immune responses depend on recognition and communication among antigen-presenting cells, lymphocytes, cytokines, and antibodies rather than on any one cell acting alone.",
      "terms": [
        "antigen-presenting cell",
        "cytokine",
        "antibody",
        "lymphocyte"
      ],
      "seeds": [
        "antibody",
        "lymphocyte"
      ],
      "termInfo": {
        "antigen-presenting cell": {
          "text": "A cell that processes antigens and displays fragments to T lymphocytes through major histocompatibility molecules.",
          "links": [
            {
              "href": "wiki:Antigen-presenting cell"
            }
          ]
        },
        "cytokine": {
          "text": "A small signaling protein used to coordinate immune, inflammatory, and other cellular responses.",
          "links": [
            {
              "href": "wiki:Cytokine"
            }
          ]
        },
        "antibody": {
          "text": "A protein produced by B-cell descendants that binds specific antigens and helps neutralize or mark targets.",
          "links": [
            {
              "href": "wiki:Antibody"
            }
          ]
        },
        "lymphocyte": {
          "text": "A white blood cell, such as a B cell or T cell, with central roles in adaptive immunity.",
          "links": [
            {
              "href": "wiki:Lymphocyte"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Immune system"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "receptor",
      "term": "receptor",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "Receptors link nervous, endocrine, and immune signaling because cells must recognize a neurotransmitter, hormone, cytokine, antigen, or related cue before they can produce a specific response.",
      "info": {
        "text": "A protein or molecular structure that selectively binds a signal and initiates or alters a cellular response.",
        "links": [
          {
            "href": "wiki:Receptor (biochemistry)"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "feedback-loop",
      "term": "feedback loop",
      "clusters": [
        0,
        1
      ],
      "fact": "Feedback loops connect nervous and endocrine regulation because neural and hormonal outputs can be increased or inhibited according to the conditions and signals they help create.",
      "info": {
        "text": "A control structure in which the output of a process influences the process's subsequent activity.",
        "links": [
          {
            "href": "wiki:Feedback"
          }
        ]
      },
      "relationKind": "dynamic"
    },
    {
      "id": "signal-amplification",
      "term": "signal amplification",
      "clusters": [
        1,
        2
      ],
      "fact": "Signal amplification connects endocrine and immune responses because receptor cascades, hormone sequences, cytokine networks, and cell proliferation can magnify a small initiating signal.",
      "info": {
        "text": "The multiplication of a biological signal through a cascade in which one activated component influences many downstream components.",
        "links": [
          {
            "href": "wiki:Signal transduction"
          }
        ]
      },
      "relationKind": "dynamic"
    }
  ],
  "lenses": [
    {
      "id": "chemical-messengers",
      "prompt": "Which concepts are chemical messengers released by cells to influence other cells?",
      "explanation": "Neurotransmitters, hormones, and cytokines are chemical messages, but they differ in source, distance, timing, targets, and physiological context.",
      "targets": [
        "neurotransmitter",
        "hormone",
        "cytokine"
      ],
      "reasons": {
        "neurotransmitter": "A neuron releases it to signal across a synapse or to a nearby target cell.",
        "hormone": "An endocrine cell releases it to act on target cells, often after transport through blood.",
        "cytokine": "Many cells, especially immune cells, release cytokines to coordinate local or systemic responses."
      }
    },
    {
      "id": "selective-recognition",
      "prompt": "Which concepts directly depend on selective molecular recognition by a receptor or antigen-binding site?",
      "explanation": "Signals affect only cells able to recognize them, while antibodies use binding sites to recognize antigens. Selectivity comes from molecular fit and receptor or binding-site expression.",
      "targets": [
        "neurotransmitter",
        "hormone",
        "cytokine",
        "antibody",
        "target cell",
        "receptor"
      ],
      "reasons": {
        "neurotransmitter": "It changes a receiving cell only if an appropriate receptor recognizes it.",
        "hormone": "A circulating hormone affects target cells that express a compatible receptor.",
        "cytokine": "Cytokine effects depend on receptor expression and downstream signaling in the responding cell.",
        "antibody": "Its antigen-binding region recognizes particular molecular structures.",
        "target cell": "A cell is a target because it has the machinery, often including a receptor, needed to respond.",
        "receptor": "Selective binding is the receptor's central role in receiving a signal."
      }
    },
    {
      "id": "circulating-through-blood",
      "prompt": "Which concepts can normally circulate through the bloodstream as signals, immune molecules, or immune cells?",
      "explanation": "Blood distributes endocrine signals and also carries immune signaling molecules, antibodies, and mobile immune cells between tissues.",
      "targets": [
        "hormone",
        "cytokine",
        "antibody",
        "lymphocyte"
      ],
      "reasons": {
        "hormone": "Many hormones reach distant target cells through the circulation.",
        "cytokine": "Some cytokines enter the circulation and contribute to systemic responses.",
        "antibody": "Secreted antibodies circulate in blood and other body fluids.",
        "lymphocyte": "Lymphocytes move through blood, lymph, and tissues as part of immune surveillance and response."
      }
    },
    {
      "id": "amplifying-responses",
      "prompt": "Which concepts can participate in cascades that multiply a signal or expand the responding cell population?",
      "explanation": "Hormone cascades, cytokine networks, lymphocyte proliferation, feedback, and intracellular signaling can turn a small initiating event into a much larger physiological response.",
      "targets": [
        "hormone",
        "cytokine",
        "lymphocyte",
        "feedback loop",
        "signal amplification"
      ],
      "reasons": {
        "hormone": "One hormone can trigger secretion of another or activate many target cells.",
        "cytokine": "Cytokines can recruit and activate additional cells and induce further signaling.",
        "lymphocyte": "Antigen-activated lymphocytes can proliferate into a larger clone of responsive cells.",
        "feedback loop": "Positive feedback can reinforce an initiating signal, while negative feedback eventually limits it.",
        "signal amplification": "Amplification explicitly multiplies downstream activity from a smaller input."
      }
    },
    {
      "id": "repeated-communication-roles",
      "prompt": "Which concepts appeared in more than one of the preceding communication lenses?",
      "explanation": "These concepts occupy more than one communication role: some are both messengers and receptor-dependent signals, while immune molecules and cells also circulate or amplify responses.",
      "targets": [
        "neurotransmitter",
        "hormone",
        "cytokine",
        "antibody",
        "lymphocyte"
      ],
      "reasons": {
        "neurotransmitter": "It appeared as both a chemical messenger and a receptor-dependent signal.",
        "hormone": "It appeared as a messenger, receptor-dependent signal, circulating molecule, and participant in amplification.",
        "cytokine": "It appeared as a messenger, receptor-dependent signal, circulating molecule, and participant in amplification.",
        "antibody": "It appeared in selective molecular recognition and circulation.",
        "lymphocyte": "It appeared in circulation and amplification through clonal expansion."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Connect cellular communication with whole-body feedback, transport, and physiological regulation.",
      "links": [
        {
          "href": "wiki:Homeostasis"
        }
      ]
    },
    "entries": [
      {
        "id": "maintaining-homeostasis",
        "reason": "Place signaling molecules and receptors inside the larger control loops that maintain internal conditions.",
        "via": [
          "feedback loop",
          "receptor"
        ]
      },
      {
        "id": "body-systems",
        "reason": "Relate cellular messages to the nervous, endocrine, immune, and circulatory systems that coordinate the body.",
        "via": [
          "communication",
          "regulation"
        ]
      },
      {
        "id": "breathing-gas-exchange",
        "reason": "Compare chemical signaling through blood with the transport and exchange of respiratory gases.",
        "via": [
          "bloodstream",
          "target cell"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Three ways cells send and receive messages",
    "summary": "Compare local neural messages, circulating hormones, and communication among immune cells.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "When your hand touches a hot surface, a signal can reach muscles quickly enough for you to pull away. Other messages coordinate activity over longer distances or across many cells. The route a signal takes helps explain who can receive it and how it changes the body’s response.\n\nA **neuron** can carry an electrical pulse called an **action potential** along its membrane. At a chemical **synapse**, the pulse triggers release of a **neurotransmitter**. The transmitter crosses a small gap and binds to receptors on another cell, which might be a neuron, a muscle cell, or a gland cell. The connections make this kind of signaling selective.\n\nAn **endocrine gland** releases a **hormone** into circulation. The **bloodstream** can carry it to many organs. A **target cell** responds when it has a suitable **receptor** and the machinery to act on the signal. Hormones and nerves can work together in a **feedback loop**. As conditions change, incoming signals can adjust later output.\n\nImmune cells also exchange information. An **antigen-presenting cell** displays a small piece of material that certain **lymphocytes** can recognize. **Cytokines** are signaling molecules that can direct or coordinate the actions of other cells. Some lymphocytes can develop into cells that make **antibodies**, proteins that bind particular targets. **Signal amplification** occurs when a small initial signal produces a larger response. A hormone can start a series of reactions inside a target cell. An immune signal can lead responsive cells to multiply. The overall response depends on how cells receive signals and influence one another."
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
      "puzzleId": "signals-and-regulation-in-the-body",
      "puzzleRevision": "fnv1a32:06a7e5a4",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:neuron": {
          "x": 361.37,
          "y": 324.63,
          "pinned": false
        },
        "term:action potential": {
          "x": 394.98,
          "y": 437,
          "pinned": false
        },
        "term:synapse": {
          "x": 289.93,
          "y": 271.65,
          "pinned": false
        },
        "term:neurotransmitter": {
          "x": 254.89,
          "y": 386.87,
          "pinned": false
        },
        "term:endocrine gland": {
          "x": 487.04,
          "y": 184.11,
          "pinned": false
        },
        "term:hormone": {
          "x": 595.95,
          "y": 141.09,
          "pinned": false
        },
        "term:bloodstream": {
          "x": 529.23,
          "y": 60.58,
          "pinned": false
        },
        "term:target cell": {
          "x": 583.3,
          "y": 271.32,
          "pinned": false
        },
        "term:antigen-presenting cell": {
          "x": 160.33,
          "y": 212.42,
          "pinned": false
        },
        "term:cytokine": {
          "x": 139.18,
          "y": 68.31,
          "pinned": false
        },
        "term:antibody": {
          "x": 300.27,
          "y": 172.05,
          "pinned": false
        },
        "term:lymphocyte": {
          "x": 242.58,
          "y": 84.67,
          "pinned": false
        },
        "term:receptor": {
          "x": 377.37,
          "y": 233.93,
          "pinned": false
        },
        "term:feedback loop": {
          "x": 469.33,
          "y": 319.16,
          "pinned": false
        },
        "term:signal amplification": {
          "x": 383.63,
          "y": 64.33,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2309.97,
        "score": 2309.9669984823367
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:31:27.092Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "signals-and-regulation-in-the-body",
      "puzzleRevision": "fnv1a32:06a7e5a4",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 706.13,
          "y": 252.26,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 449.48,
          "pinned": false
        },
        "cluster:2": {
          "x": 253.87,
          "y": 252.26,
          "pinned": false
        }
      },
      "bridges": {
        "term:receptor": {
          "x": 480,
          "y": 318,
          "pinned": false
        },
        "term:feedback loop": {
          "x": 665.13,
          "y": 380.72,
          "pinned": false
        },
        "term:signal amplification": {
          "x": 270.85,
          "y": 390.67,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "neuron",
          "action potential",
          "synapse",
          "neurotransmitter"
        ],
        "cluster:1": [
          "endocrine gland",
          "hormone",
          "bloodstream",
          "target cell"
        ],
        "cluster:2": [
          "antigen-presenting cell",
          "cytokine",
          "antibody",
          "lymphocyte"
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
        "totalLength": 544.674997257386
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:31:30.141Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "signals-and-regulation-in-the-body",
      "puzzleRevision": "fnv1a32:06a7e5a4",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:neuron": {
          "x": 775.37,
          "y": 323.13
        },
        "term:action potential": {
          "x": 814.74,
          "y": 437.86
        },
        "term:synapse": {
          "x": 779.5,
          "y": 557.21
        },
        "term:neurotransmitter": {
          "x": 655.45,
          "y": 567.16
        },
        "term:endocrine gland": {
          "x": 303.62,
          "y": 566.1
        },
        "term:hormone": {
          "x": 183.58,
          "y": 548.76
        },
        "term:bloodstream": {
          "x": 150.74,
          "y": 445.15
        },
        "term:target cell": {
          "x": 179.78,
          "y": 327.38
        },
        "term:antigen-presenting cell": {
          "x": 558.9,
          "y": 22
        },
        "term:cytokine": {
          "x": 708.54,
          "y": 22
        },
        "term:antibody": {
          "x": 782.39,
          "y": 92.79
        },
        "term:lymphocyte": {
          "x": 757.96,
          "y": 198.71
        },
        "term:receptor": {
          "x": 559.75,
          "y": 328.72
        },
        "term:feedback loop": {
          "x": 481.01,
          "y": 417.92
        },
        "term:signal amplification": {
          "x": 432.71,
          "y": 269.63
        },
        "cluster:0": {
          "x": 661.09,
          "y": 411.34
        },
        "cluster:1": {
          "x": 302.76,
          "y": 407
        },
        "cluster:2": {
          "x": 624.9,
          "y": 183.81
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:31:33.687Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:31:24.250Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
