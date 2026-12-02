// Generated from content/puzzles/neural-networks-layer-by-layer.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "neural-networks-layer-by-layer",
  "title": "Neural networks, layer by layer",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "artificial-intelligence"
  },
  "tags": [
    "artificial intelligence",
    "machine learning",
    "neural networks"
  ],
  "info": {
    "text": "A neural network is both a layered computation and a trainable system: signals move forward to make a prediction, while error information moves backward to improve the parameters.",
    "links": [
      {
        "href": "wiki:Artificial neural network"
      }
    ]
  },
  "clusters": [
    {
      "id": "layered-architecture",
      "name": "Layered architecture",
      "color": "teal",
      "fact": "A feedforward network receives values at an input layer, transforms them through one or more hidden layers, and produces a result at an output layer; connection weights determine how strongly units influence one another.",
      "terms": [
        "input layer",
        "hidden layer",
        "output layer",
        "connection weight"
      ],
      "seeds": [
        "input layer",
        "output layer"
      ],
      "termInfo": {
        "input layer": {
          "text": "The network boundary that receives the numerical representation of an example.",
          "links": [
            {
              "href": "wiki:Artificial neural network"
            }
          ]
        },
        "hidden layer": {
          "text": "A layer between input and output that learns intermediate representations.",
          "links": [
            {
              "href": "wiki:Hidden layer"
            }
          ]
        },
        "output layer": {
          "text": "The final layer that produces prediction values or scores.",
          "links": [
            {
              "href": "wiki:Artificial neural network"
            }
          ]
        },
        "connection weight": {
          "text": "A learned multiplier controlling how strongly one unit's output contributes to another unit.",
          "links": [
            {
              "href": "wiki:Weight (artificial neural network)"
            }
          ]
        }
      }
    },
    {
      "id": "forward-computation",
      "name": "Forward computation",
      "color": "blue",
      "fact": "During a forward pass, a unit forms a weighted sum, adds a bias, and applies an activation function; repeating that computation across layers turns an input into a prediction.",
      "terms": [
        "weighted sum",
        "bias",
        "activation function"
      ],
      "seeds": [
        "weighted sum",
        "activation function"
      ],
      "termInfo": {
        "weighted sum": {
          "text": "The sum of incoming values after each has been multiplied by its connection weight.",
          "links": [
            {
              "href": "wiki:Linear combination"
            }
          ]
        },
        "bias": {
          "text": "A learned offset added before a unit's activation function is applied.",
          "links": [
            {
              "href": "wiki:Bias (machine learning)"
            }
          ]
        },
        "activation function": {
          "text": "A usually nonlinear transformation applied to a unit's combined input.",
          "links": [
            {
              "href": "wiki:Activation function"
            }
          ]
        }
      }
    },
    {
      "id": "measuring-prediction-error",
      "name": "Measuring prediction error",
      "color": "amber",
      "fact": "A training objective compares the network's prediction with a target and reduces that comparison to a loss whose value says what learning should improve.",
      "terms": [
        "prediction",
        "target",
        "loss"
      ],
      "seeds": [
        "target",
        "loss"
      ],
      "termInfo": {
        "prediction": {
          "text": "The output value or scores produced by the network for an example.",
          "links": [
            {
              "href": "wiki:Prediction"
            }
          ]
        },
        "target": {
          "text": "The desired or observed output used to evaluate a training prediction.",
          "links": [
            {
              "href": "wiki:Supervised learning"
            }
          ]
        },
        "loss": {
          "text": "A numerical measure of how far a prediction is from the training objective.",
          "links": [
            {
              "href": "wiki:Loss function"
            }
          ]
        }
      }
    },
    {
      "id": "updating-the-parameters",
      "name": "Updating the parameters",
      "color": "magenta",
      "fact": "Backpropagation computes gradients of the loss, and an optimizer combines those gradients with an update rule and learning rate to change the parameters.",
      "terms": [
        "backpropagation",
        "gradient",
        "optimizer",
        "learning rate"
      ],
      "seeds": [
        "backpropagation",
        "optimizer"
      ],
      "termInfo": {
        "backpropagation": {
          "text": "An efficient use of the chain rule to calculate how network parameters contributed to loss.",
          "links": [
            {
              "href": "wiki:Backpropagation"
            }
          ]
        },
        "gradient": {
          "text": "The collection of derivatives showing how a small change in each parameter would change loss.",
          "links": [
            {
              "href": "wiki:Gradient"
            }
          ]
        },
        "optimizer": {
          "text": "An update rule that uses gradients and other state to change trainable parameters.",
          "links": [
            {
              "href": "wiki:Stochastic gradient descent"
            }
          ]
        },
        "learning rate": {
          "text": "A hyperparameter controlling the scale of parameter updates made during optimization.",
          "links": [
            {
              "href": "wiki:Learning rate"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "neuron",
      "term": "neuron",
      "clusters": [
        0,
        1
      ],
      "fact": "A simplified artificial neuron is where architecture becomes computation: it receives weighted connections, adds a bias, applies an activation function, and sends the result to the next layer.",
      "info": {
        "text": "A computational unit that combines inputs and applies an activation function to produce an output.",
        "links": [
          {
            "href": "wiki:Artificial neuron"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "connection weight",
        "activation function"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "parameter",
      "term": "parameter",
      "clusters": [
        0,
        3
      ],
      "fact": "Connection weights and biases are trainable parameters: the architecture provides places to store them, and learning changes them according to gradients from the loss.",
      "info": {
        "text": "A value inside the network, usually a weight or bias, adjusted during training.",
        "links": [
          {
            "href": "wiki:Parameter (statistics)"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "connection weight",
        "gradient"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 0
      }
    },
    {
      "id": "training-step",
      "term": "training step",
      "clusters": [
        1,
        2,
        3
      ],
      "fact": "One training step joins the two directions of work: a forward pass produces a prediction and loss, then backpropagation and the optimizer use that result to update parameters.",
      "info": {
        "text": "One cycle of forward computation, loss measurement, gradient calculation, and parameter updating.",
        "links": [
          {
            "href": "wiki:Backpropagation"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "activation function",
        "loss",
        "backpropagation"
      ]
    },
    {
      "id": "forward-pass",
      "term": "forward pass",
      "clusters": [
        1,
        2
      ],
      "fact": "A forward pass turns the current input into a prediction; during training, that prediction then enters the loss calculation against a target.",
      "info": {
        "text": "The input-to-output evaluation of a network using its current parameters.",
        "links": [
          {
            "href": "wiki:Feedforward neural network"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "activation function",
        "prediction"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    }
  ],
  "lenses": [
    {
      "id": "forward-information-flow",
      "prompt": "Which concepts trace information from the network's entrance to its output?",
      "explanation": "Signals enter at the input layer and pass through hidden layers, where each unit forms a weighted sum, adds a bias, and applies an activation function before the result reaches the output layer.",
      "targets": [
        "input layer",
        "hidden layer",
        "output layer",
        "weighted sum",
        "bias",
        "activation function"
      ],
      "reasons": {
        "input layer": "It receives the represented example.",
        "hidden layer": "It transforms intermediate representations.",
        "output layer": "It produces the network's prediction scores or values.",
        "weighted sum": "It combines incoming signals according to learned connection strengths.",
        "bias": "It shifts a unit's combined input before the activation function is applied, the same forward-pass step as the weighted sum.",
        "activation function": "It transforms the combined signal before passing it onward."
      }
    },
    {
      "id": "changed-by-the-optimizer",
      "prompt": "Which concepts name trainable values that an optimizer can change?",
      "explanation": "Connection weights and biases are the network's ordinary trainable parameters. Gradients tell the optimizer how to change them.",
      "targets": [
        "connection weight",
        "bias",
        "parameter"
      ],
      "reasons": {
        "connection weight": "Its value controls the influence of one incoming connection.",
        "bias": "Its value shifts a unit's combined input before activation.",
        "parameter": "This bridge is the general name for learned weights and biases."
      }
    },
    {
      "id": "training-only-work",
      "prompt": "Which concepts are needed to train the network but not to perform an ordinary prediction after training?",
      "explanation": "Ordinary inference needs the forward computation. Training additionally compares a prediction with a target, measures loss, backpropagates gradients, and applies an optimizer update whose size is influenced by the learning rate.",
      "targets": [
        "target",
        "loss",
        "backpropagation",
        "gradient",
        "optimizer",
        "learning rate"
      ],
      "reasons": {
        "target": "It supplies the desired output against which a training prediction is compared.",
        "loss": "Training needs a scalar objective to say how wrong the prediction was.",
        "backpropagation": "It propagates derivative information backward after the forward result is known.",
        "gradient": "It gives the local direction of change for each trainable value.",
        "optimizer": "It applies an update rule to the parameters.",
        "learning rate": "It controls the scale of an optimizer's parameter updates."
      }
    },
    {
      "id": "forward-then-backward",
      "prompt": "Which concepts trace one training example from forward computation through the return of update information?",
      "explanation": "The forward pass produces a prediction, the loss evaluates it, and backpropagation carries gradient information toward each parameter. This separates the direction of prediction from the direction used to learn.",
      "targets": [
        "forward pass",
        "prediction",
        "loss",
        "backpropagation",
        "gradient",
        "parameter"
      ],
      "reasons": {
        "forward pass": "It computes the network's output using the current parameters.",
        "prediction": "It is the forward result evaluated during training.",
        "loss": "It reduces the prediction-target comparison to an objective.",
        "backpropagation": "It propagates derivative information backward through the computation.",
        "gradient": "It quantifies how each parameter contributed locally to the loss.",
        "parameter": "It is the trainable value that the returned update information can change."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Place neural networks between the general machine-learning workflow and their use inside language models."
    },
    "entries": [
      {
        "id": "learning-from-examples",
        "reason": "Step back to see where neural-network training fits in the larger data, fitting, and evaluation workflow."
      },
      {
        "id": "how-language-models-generate-text",
        "reason": "See how transformer language models use learned neural computations to predict one token at a time."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Follow one prediction through a network",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine estimating a bicycle trip's duration from distance and hilliness. The input layer receives the two measurements. A hidden neuron multiplies each input by a connection weight, adds the products and a bias, then applies an activation function. A nonlinear activation lets successive layers represent relationships that a single linear formula cannot capture.\n\nA forward pass carries these intermediate values through the hidden layers to the output layer. Suppose the prediction is 18 minutes and the recorded target is 22. With squared-error loss, this example contributes 16 squared minutes of loss. That number measures the error but does not tell each connection how to change.\n\nBackpropagation works backward through the calculation to obtain gradients of the loss with respect to the weights and biases. An optimizer uses those gradients to update the parameters. The learning rate influences the size of an update. On the next forward pass the same inputs can yield a different estimate because the parameters have changed."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6.2 Astra)",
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
      "puzzleId": "neural-networks-layer-by-layer",
      "puzzleRevision": "fnv1a32:79be0cbf",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:input layer": {
          "x": 767.8,
          "y": 295.54,
          "pinned": false
        },
        "term:hidden layer": {
          "x": 880.13,
          "y": 339,
          "pinned": false
        },
        "term:output layer": {
          "x": 782.71,
          "y": 415.07,
          "pinned": false
        },
        "term:connection weight": {
          "x": 651.89,
          "y": 367.06,
          "pinned": false
        },
        "term:weighted sum": {
          "x": 322.14,
          "y": 558.43,
          "pinned": false
        },
        "term:bias": {
          "x": 278.74,
          "y": 470.11,
          "pinned": false
        },
        "term:activation function": {
          "x": 392.66,
          "y": 430.99,
          "pinned": false
        },
        "term:prediction": {
          "x": 209.43,
          "y": 254.81,
          "pinned": false
        },
        "term:target": {
          "x": 228.12,
          "y": 158.21,
          "pinned": false
        },
        "term:loss": {
          "x": 289.3,
          "y": 208.96,
          "pinned": false
        },
        "term:backpropagation": {
          "x": 476.11,
          "y": 197.34,
          "pinned": false
        },
        "term:gradient": {
          "x": 574.72,
          "y": 266.51,
          "pinned": false
        },
        "term:optimizer": {
          "x": 595.99,
          "y": 167.22,
          "pinned": false
        },
        "term:learning rate": {
          "x": 528.2,
          "y": 71.5,
          "pinned": false
        },
        "term:neuron": {
          "x": 523.36,
          "y": 417.53,
          "pinned": false
        },
        "term:parameter": {
          "x": 672.41,
          "y": 238.79,
          "pinned": false
        },
        "term:training step": {
          "x": 370.87,
          "y": 283.8,
          "pinned": false
        },
        "term:forward pass": {
          "x": 267.29,
          "y": 356.85,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2808.07,
        "score": 2808.0655135207644
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:35:26.522Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "neural-networks-layer-by-layer",
      "puzzleRevision": "fnv1a32:79be0cbf",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 798.76,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 582.03,
          "pinned": false
        },
        "cluster:2": {
          "x": 251.24,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 213.97,
          "pinned": false
        }
      },
      "bridges": {
        "term:neuron": {
          "x": 672.6,
          "y": 515.88,
          "pinned": false
        },
        "term:parameter": {
          "x": 606.73,
          "y": 361.14,
          "pinned": false
        },
        "term:training step": {
          "x": 433.75,
          "y": 398,
          "pinned": false
        },
        "term:forward pass": {
          "x": 351.35,
          "y": 526.78,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "input layer",
          "hidden layer",
          "output layer",
          "connection weight"
        ],
        "cluster:1": [
          "weighted sum",
          "bias",
          "activation function"
        ],
        "cluster:2": [
          "prediction",
          "target",
          "loss"
        ],
        "cluster:3": [
          "backpropagation",
          "gradient",
          "optimizer",
          "learning rate"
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
        "totalLength": 584.6644311769323
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:35:29.227Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "neural-networks-layer-by-layer",
      "puzzleRevision": "fnv1a32:79be0cbf",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:input layer": {
          "x": 588.19,
          "y": 598
        },
        "term:hidden layer": {
          "x": 421.28,
          "y": 598
        },
        "term:output layer": {
          "x": 293.74,
          "y": 594.64
        },
        "term:connection weight": {
          "x": 575.94,
          "y": 320.54
        },
        "term:weighted sum": {
          "x": 166.25,
          "y": 592.51
        },
        "term:bias": {
          "x": 79,
          "y": 443.55
        },
        "term:activation function": {
          "x": 360.51,
          "y": 379.75
        },
        "term:prediction": {
          "x": 392.41,
          "y": 141.14
        },
        "term:target": {
          "x": 354.26,
          "y": 22
        },
        "term:loss": {
          "x": 498.28,
          "y": 165.2
        },
        "term:backpropagation": {
          "x": 608.61,
          "y": 171.15
        },
        "term:gradient": {
          "x": 676.64,
          "y": 403.7
        },
        "term:optimizer": {
          "x": 893.94,
          "y": 229.06
        },
        "term:learning rate": {
          "x": 852.6,
          "y": 399.79
        },
        "term:neuron": {
          "x": 361.47,
          "y": 510.22
        },
        "term:parameter": {
          "x": 653.44,
          "y": 506.2
        },
        "term:training step": {
          "x": 445.57,
          "y": 254.25
        },
        "term:forward pass": {
          "x": 316,
          "y": 236.71
        },
        "cluster:0": {
          "x": 507.44,
          "y": 474.45
        },
        "cluster:1": {
          "x": 203.16,
          "y": 447.63
        },
        "cluster:2": {
          "x": 507.09,
          "y": 22
        },
        "cluster:3": {
          "x": 747.35,
          "y": 272.2
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:35:31.416Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:35:24.405Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
