// Generated from content/puzzles/learning-from-examples.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "learning-from-examples",
  "title": "Learning from examples",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "artificial-intelligence"
  },
  "tags": [
    "artificial intelligence",
    "machine learning"
  ],
  "info": {
    "text": "A machine-learning system turns examples into adjustable parameters, then has to prove that what it learned works on data it did not train on.",
    "links": [
      {
        "href": "wiki:Machine learning"
      }
    ]
  },
  "clusters": [
    {
      "id": "training-data",
      "name": "Training data",
      "color": "teal",
      "fact": "Learning begins with a training set made of examples: features describe what the model may use, while labels provide the target answer in supervised learning.",
      "terms": [
        "example",
        "feature",
        "label",
        "training set"
      ],
      "seeds": [
        "feature",
        "label"
      ],
      "termInfo": {
        "example": {
          "text": "One case presented to a learning system, usually as an input and sometimes with a target output.",
          "links": [
            {
              "href": "wiki:Training data"
            }
          ]
        },
        "feature": {
          "text": "A measurable input property used to represent an example to a model.",
          "links": [
            {
              "href": "wiki:Feature (machine learning)"
            }
          ]
        },
        "label": {
          "text": "The target category or value attached to an example for supervised learning.",
          "links": [
            {
              "href": "wiki:Labeled data"
            }
          ]
        },
        "training set": {
          "text": "The examples used to fit a model's parameters.",
          "links": [
            {
              "href": "wiki:Training, validation, and test data sets"
            }
          ]
        }
      }
    },
    {
      "id": "fitting-a-model",
      "name": "Fitting a model",
      "color": "blue",
      "fact": "Training adjusts a model's parameters to reduce a loss function; gradient descent is one family of methods for finding parameter changes that lower that error.",
      "terms": [
        "model",
        "parameter",
        "loss function",
        "gradient descent"
      ],
      "seeds": [
        "model",
        "loss function"
      ],
      "termInfo": {
        "model": {
          "text": "A mathematical or computational structure that maps inputs to predictions.",
          "links": [
            {
              "href": "wiki:Statistical model"
            }
          ]
        },
        "parameter": {
          "text": "A value inside a model that is adjusted from data during training.",
          "links": [
            {
              "href": "wiki:Parameter (statistics)"
            }
          ]
        },
        "loss function": {
          "text": "A numerical measure of prediction error that training attempts to minimize.",
          "links": [
            {
              "href": "wiki:Loss function"
            }
          ]
        },
        "gradient descent": {
          "text": "An optimization method that repeatedly changes parameters in a direction that reduces loss.",
          "links": [
            {
              "href": "wiki:Gradient descent"
            }
          ]
        }
      }
    },
    {
      "id": "checking-generalization",
      "name": "Checking generalization",
      "color": "amber",
      "fact": "A useful model must generalize beyond its training examples: validation data guides choices, test data supports a final estimate, and an evaluation metric reveals whether apparent learning is really overfitting.",
      "terms": [
        "validation set",
        "test set",
        "evaluation metric",
        "overfitting"
      ],
      "seeds": [
        "test set",
        "overfitting"
      ],
      "termInfo": {
        "validation set": {
          "text": "Held-out data used during development to compare choices without fitting ordinary model parameters on it.",
          "links": [
            {
              "href": "wiki:Training, validation, and test data sets"
            }
          ]
        },
        "test set": {
          "text": "Data reserved for estimating final performance after development choices have been made.",
          "links": [
            {
              "href": "wiki:Training, validation, and test data sets"
            }
          ]
        },
        "evaluation metric": {
          "text": "A measure, such as accuracy or mean squared error, used to summarize model performance.",
          "links": [
            {
              "href": "wiki:Evaluation of machine learning models"
            }
          ]
        },
        "overfitting": {
          "text": "Learning the training data's peculiarities so closely that performance suffers on new examples.",
          "links": [
            {
              "href": "wiki:Overfitting"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "supervised-learning",
      "term": "supervised learning",
      "clusters": [
        0,
        1
      ],
      "fact": "Supervised learning connects labeled examples to fitting: the model predicts from features, compares each prediction with its label, and adjusts parameters to reduce the resulting loss.",
      "info": {
        "text": "Learning a mapping from inputs to known target outputs supplied in labeled examples.",
        "links": [
          {
            "href": "wiki:Supervised learning"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "label",
        "loss function"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "hyperparameter",
      "term": "hyperparameter",
      "clusters": [
        1,
        2
      ],
      "fact": "A hyperparameter controls training or model structure but is not fitted like an ordinary parameter; developers commonly compare hyperparameter choices using validation performance.",
      "info": {
        "text": "A setting chosen around training, such as a learning rate or model depth, rather than learned as an ordinary parameter.",
        "links": [
          {
            "href": "wiki:Hyperparameter (machine learning)"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "parameter",
        "validation set"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "id": "data-leakage",
      "term": "data leakage",
      "clusters": [
        0,
        2
      ],
      "fact": "Data leakage breaks the boundary between learning and evaluation: information unavailable in real use, or reserved for validation or testing, slips into training and makes performance look better than it is.",
      "info": {
        "text": "Improper use of information during model development that would not legitimately be available when predictions are made.",
        "links": [
          {
            "href": "wiki:Leakage (machine learning)"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "training set",
        "test set"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 0
      }
    }
  ],
  "lenses": [
    {
      "id": "defined-before-fitting",
      "prompt": "Which concepts must be defined or assembled before fitting can begin?",
      "explanation": "Learning needs examples, a representation in features, target labels when supervision is used, a model to adjust, a loss that states what counts as error, and hyperparameters chosen around training rather than learned by it -- all settled before fitting starts.",
      "targets": [
        "example",
        "feature",
        "label",
        "model",
        "loss function",
        "hyperparameter"
      ],
      "reasons": {
        "example": "Examples are the individual cases from which the system learns.",
        "feature": "Features determine what information from each example the model can use.",
        "label": "In supervised learning, labels supply the target answer.",
        "model": "A model supplies the adjustable form that will be fitted.",
        "loss function": "The loss function defines the error that fitting will try to reduce.",
        "hyperparameter": "A hyperparameter such as a learning rate is chosen before fitting begins, not produced by it."
      }
    },
    {
      "id": "separating-data-roles",
      "prompt": "Which concepts explain why training, model selection, and final evaluation need clearly separated data roles?",
      "explanation": "Parameters are fitted on training data, validation data guides development choices, and test data supports a final estimate. Overfitting shows why training success is insufficient, while leakage shows what goes wrong when the boundaries are breached.",
      "targets": [
        "training set",
        "validation set",
        "test set",
        "overfitting",
        "data leakage"
      ],
      "reasons": {
        "training set": "It is the data legitimately used to fit ordinary model parameters.",
        "validation set": "It informs choices around training without becoming parameter-fitting data.",
        "test set": "It is reserved for an independent final check.",
        "overfitting": "It is the failure that held-out evaluation is meant to reveal.",
        "data leakage": "It names the contamination that makes a held-out estimate misleading."
      }
    },
    {
      "id": "human-design-choices",
      "prompt": "Which concepts encode choices made by the people building the learning system, rather than values learned directly as model parameters?",
      "explanation": "Builders decide how examples are represented, what targets mean, which errors training should penalize, how success will be reported, and which external training settings to try.",
      "targets": [
        "feature",
        "label",
        "loss function",
        "evaluation metric",
        "hyperparameter"
      ],
      "reasons": {
        "feature": "People and preprocessing pipelines decide what measurements become usable inputs.",
        "label": "A labeling rule defines the target the system is asked to reproduce.",
        "loss function": "The training objective expresses a design choice about which mistakes matter.",
        "evaluation metric": "The reported metric expresses a choice about what successful behavior means.",
        "hyperparameter": "A hyperparameter is selected around training rather than learned as an ordinary model parameter."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Continue from the overall learning workflow into the mechanics of neural networks and language models."
    },
    "entries": [
      {
        "id": "neural-networks-layer-by-layer",
        "reason": "See how one important family of models carries out fitting with layers, gradients, and backpropagation."
      },
      {
        "id": "how-language-models-generate-text",
        "reason": "Follow the same ideas into a system trained to predict and generate sequences of tokens."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Learning a rule that holds up tomorrow",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Suppose a library wants to predict next week's book returns. A past loan is an example, the loan length is a feature, and whether the book came back on time is a label. In supervised learning the training set pairs features with known labels. Only information available when making a future prediction belongs among its inputs.\n\nA model uses adjustable parameters to turn those features into a prediction. A loss function measures how costly its mistakes are. Gradient descent uses the slope of the loss to adjust parameters. A hyperparameter, such as the learning rate, governs how that fitting proceeds.\n\nUse a validation set to choose settings and an untouched test set for the final estimate of performance. Choose an evaluation metric that reflects the decision the library cares about. If training performance improves while validation performance deteriorates, the model may be overfitting. If a feature records the eventual return date, even excellent test scores can be misleading. That is data leakage because the answer has slipped into the inputs."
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
      "puzzleId": "learning-from-examples",
      "puzzleRevision": "fnv1a32:6eb18845",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:example": {
          "x": 595.95,
          "y": 192.65,
          "pinned": false
        },
        "term:feature": {
          "x": 568.53,
          "y": 104.73,
          "pinned": false
        },
        "term:label": {
          "x": 513.13,
          "y": 170.25,
          "pinned": false
        },
        "term:training set": {
          "x": 463.13,
          "y": 81.87,
          "pinned": false
        },
        "term:model": {
          "x": 358.03,
          "y": 437,
          "pinned": false
        },
        "term:parameter": {
          "x": 336.64,
          "y": 347.44,
          "pinned": false
        },
        "term:loss function": {
          "x": 462.72,
          "y": 437,
          "pinned": false
        },
        "term:gradient descent": {
          "x": 243.94,
          "y": 433.88,
          "pinned": false
        },
        "term:validation set": {
          "x": 290.51,
          "y": 170.25,
          "pinned": false
        },
        "term:test set": {
          "x": 233.49,
          "y": 67.75,
          "pinned": false
        },
        "term:evaluation metric": {
          "x": 145.31,
          "y": 158.81,
          "pinned": false
        },
        "term:overfitting": {
          "x": 135.37,
          "y": 23,
          "pinned": false
        },
        "term:supervised learning": {
          "x": 479.33,
          "y": 289.14,
          "pinned": false
        },
        "term:hyperparameter": {
          "x": 229.66,
          "y": 292.1,
          "pinned": false
        },
        "term:data leakage": {
          "x": 343.3,
          "y": 51.56,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2010.52,
        "score": 2010.51696226762
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:34:44.682Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "learning-from-examples",
      "puzzleRevision": "fnv1a32:6eb18845",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 428.98,
          "pinned": false
        },
        "cluster:1": {
          "x": 696.21,
          "y": 262.51,
          "pinned": false
        },
        "cluster:2": {
          "x": 263.79,
          "y": 262.51,
          "pinned": false
        }
      },
      "bridges": {
        "term:supervised learning": {
          "x": 684.27,
          "y": 441.91,
          "pinned": false
        },
        "term:hyperparameter": {
          "x": 480,
          "y": 262.51,
          "pinned": false
        },
        "term:data leakage": {
          "x": 298.35,
          "y": 419.28,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "example",
          "feature",
          "label",
          "training set"
        ],
        "cluster:1": [
          "model",
          "parameter",
          "loss function",
          "gradient descent"
        ],
        "cluster:2": [
          "validation set",
          "test set",
          "evaluation metric",
          "overfitting"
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
        "totalLength": 416.97898967645074
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:34:47.652Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "learning-from-examples",
      "puzzleRevision": "fnv1a32:6eb18845",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:example": {
          "x": 382.27,
          "y": 22
        },
        "term:feature": {
          "x": 567.52,
          "y": 22
        },
        "term:label": {
          "x": 368.52,
          "y": 112.56
        },
        "term:training set": {
          "x": 571.63,
          "y": 177.87
        },
        "term:model": {
          "x": 217.86,
          "y": 526.04
        },
        "term:parameter": {
          "x": 403.54,
          "y": 503.56
        },
        "term:loss function": {
          "x": 276.29,
          "y": 292.68
        },
        "term:gradient descent": {
          "x": 148.95,
          "y": 430.04
        },
        "term:validation set": {
          "x": 527.64,
          "y": 495.24
        },
        "term:test set": {
          "x": 653.28,
          "y": 258.81
        },
        "term:evaluation metric": {
          "x": 846.63,
          "y": 438.85
        },
        "term:overfitting": {
          "x": 753.45,
          "y": 543.68
        },
        "term:supervised learning": {
          "x": 416.05,
          "y": 230.98
        },
        "term:hyperparameter": {
          "x": 441.17,
          "y": 384.89
        },
        "term:data leakage": {
          "x": 547.15,
          "y": 303.07
        },
        "cluster:0": {
          "x": 474.87,
          "y": 89.96
        },
        "cluster:1": {
          "x": 298.6,
          "y": 431.09
        },
        "cluster:2": {
          "x": 671.45,
          "y": 407.36
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:34:50.430Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:34:41.624Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
