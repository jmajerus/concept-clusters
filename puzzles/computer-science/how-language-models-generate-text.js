// Generated from content/puzzles/how-language-models-generate-text.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "how-language-models-generate-text",
  "title": "How language models generate text",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "artificial-intelligence"
  },
  "tags": [
    "artificial intelligence",
    "generative AI",
    "language models"
  ],
  "info": {
    "text": "A language model does not write a whole response at once: it represents text as tokens, transforms their context through attention, and repeatedly chooses a possible next token.",
    "links": [
      {
        "href": "wiki:Large language model"
      }
    ]
  },
  "clusters": [
    {
      "id": "representing-text",
      "name": "Representing text",
      "color": "teal",
      "fact": "A tokenizer divides text into tokens, embeddings turn token identities into learned vectors, and a context window limits how much of the sequence can influence the current prediction.",
      "terms": [
        "tokenizer",
        "token",
        "embedding",
        "context window"
      ],
      "seeds": [
        "tokenizer",
        "token"
      ],
      "termInfo": {
        "tokenizer": {
          "text": "The component and rule set that converts text to token identifiers and back again.",
          "links": [
            {
              "href": "wiki:Natural language processing"
            }
          ]
        },
        "token": {
          "text": "A vocabulary unit processed by the model, often a word, word piece, character, or byte sequence.",
          "links": [
            {
              "href": "wiki:Lexical analysis"
            }
          ]
        },
        "embedding": {
          "text": "A learned numerical vector used to represent a token or other discrete item.",
          "links": [
            {
              "href": "wiki:Word embedding"
            }
          ]
        },
        "context window": {
          "text": "The bounded amount of preceding and current sequence information available for one model computation.",
          "links": [
            {
              "href": "wiki:Large language model"
            }
          ]
        }
      }
    },
    {
      "id": "computing-attention",
      "name": "Computing attention",
      "color": "blue",
      "fact": "Self-attention compares each position's query with other positions' keys, turns those matches into attention weights, and uses the weights to combine value vectors into contextual representations.",
      "terms": [
        "query vector",
        "key vector",
        "value vector",
        "attention weight"
      ],
      "seeds": [
        "query vector",
        "key vector"
      ],
      "termInfo": {
        "query vector": {
          "text": "A learned projection representing what the current position is seeking from other positions.",
          "links": [
            {
              "href": "wiki:Attention (machine learning)"
            }
          ]
        },
        "key vector": {
          "text": "A learned projection compared with a query to help determine relevance.",
          "links": [
            {
              "href": "wiki:Attention (machine learning)"
            }
          ]
        },
        "value vector": {
          "text": "A learned projection carrying the information combined by attention weights.",
          "links": [
            {
              "href": "wiki:Attention (machine learning)"
            }
          ]
        },
        "attention weight": {
          "text": "A normalized score controlling how much one position's value contributes to another position's representation.",
          "links": [
            {
              "href": "wiki:Attention (machine learning)"
            }
          ]
        }
      }
    },
    {
      "id": "scoring-the-next-token",
      "name": "Scoring the next token",
      "color": "amber",
      "fact": "For next-token prediction, the model assigns a logit to each vocabulary item and softmax converts those scores into a probability distribution.",
      "terms": [
        "vocabulary",
        "logits",
        "softmax",
        "next-token prediction"
      ],
      "seeds": [
        "logits",
        "next-token prediction"
      ],
      "termInfo": {
        "vocabulary": {
          "text": "The finite inventory of token identifiers among which the model assigns next-token scores.",
          "links": [
            {
              "href": "wiki:Language model"
            }
          ]
        },
        "logits": {
          "text": "Unnormalized output scores, one for each possible vocabulary token.",
          "links": [
            {
              "href": "wiki:Logit"
            }
          ]
        },
        "softmax": {
          "text": "A function that converts a collection of scores into nonnegative probabilities summing to one.",
          "links": [
            {
              "href": "wiki:Softmax function"
            }
          ]
        },
        "next-token prediction": {
          "text": "Estimating a probability distribution for the token that follows the current sequence.",
          "links": [
            {
              "href": "wiki:Language model"
            }
          ]
        }
      }
    },
    {
      "id": "decoding-a-continuation",
      "name": "Decoding a continuation",
      "color": "magenta",
      "fact": "A decoding strategy turns the probability distribution into an emitted token: it may take the highest score or sample, while controls such as temperature reshape the choice.",
      "terms": [
        "greedy decoding",
        "sampling",
        "temperature"
      ],
      "seeds": [
        "sampling",
        "temperature"
      ],
      "termInfo": {
        "greedy decoding": {
          "text": "Choosing the highest-probability token at each generation step.",
          "links": [
            {
              "href": "wiki:Greedy algorithm"
            }
          ]
        },
        "sampling": {
          "text": "Selecting a token stochastically from a probability distribution, often after applying decoding controls.",
          "links": [
            {
              "href": "wiki:Sampling (statistics)"
            }
          ]
        },
        "temperature": {
          "text": "A decoding control that rescales logits before softmax, changing how concentrated the resulting distribution is.",
          "links": [
            {
              "href": "wiki:Softmax function"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "positional-encoding",
      "term": "positional encoding",
      "clusters": [
        0,
        1
      ],
      "fact": "Because attention alone does not inherently say which token came first, positional information is added to token representations so attention can use sequence order.",
      "info": {
        "text": "Numerical information added or applied to representations so a transformer can distinguish token positions.",
        "links": [
          {
            "href": "wiki:Transformer (deep learning architecture)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "embedding",
        "query vector"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "transformer",
      "term": "transformer",
      "clusters": [
        1,
        2
      ],
      "fact": "A transformer stacks attention and feedforward computations to build contextual representations; a language-model output layer then turns the final representations into next-token scores.",
      "info": {
        "text": "A neural-network architecture built around attention, residual connections, normalization, and position-wise feedforward computation.",
        "links": [
          {
            "href": "wiki:Transformer (deep learning architecture)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "attention weight",
        "logits"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "autoregressive-loop",
      "term": "autoregressive loop",
      "clusters": [
        0,
        2,
        3
      ],
      "fact": "After a token is chosen, it is appended to the represented sequence and becomes part of the context used to predict the following token; generation is this loop repeated many times.",
      "info": {
        "text": "A generation process that feeds previous outputs back in as inputs for the next prediction.",
        "links": [
          {
            "href": "wiki:Autoregressive model"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "context window",
        "next-token prediction",
        "sampling"
      ]
    }
  ],
  "lenses": [
    {
      "id": "turning-text-into-model-input",
      "prompt": "Which concepts help turn ordered text into numerical input the model can process?",
      "explanation": "A tokenizer splits text into tokens, embeddings turn those token identities into vectors, positional encoding carries order, and the context window limits how much of that represented sequence can be processed at once.",
      "targets": [
        "tokenizer",
        "token",
        "embedding",
        "context window",
        "positional encoding"
      ],
      "reasons": {
        "tokenizer": "It applies the rule that divides text into vocabulary units.",
        "token": "It is the discrete unit assigned an identity for model input.",
        "embedding": "It maps a token identity to a learned vector.",
        "context window": "It bounds the sequence available as input for the current prediction.",
        "positional encoding": "It adds information about where each token occurs in the sequence."
      }
    },
    {
      "id": "producing-a-choice",
      "prompt": "Which concepts participate directly in turning the current representation into a choice among possible next tokens?",
      "explanation": "Attention weights combine value vectors into contextual representations; the output computation turns those representations into logits, softmax turns logits into probabilities, and a decoding rule samples or selects a token.",
      "targets": [
        "attention weight",
        "value vector",
        "logits",
        "softmax",
        "sampling",
        "greedy decoding"
      ],
      "reasons": {
        "attention weight": "It controls how much a value vector contributes to a contextual representation.",
        "value vector": "It carries the information combined according to attention weights.",
        "logits": "They are the unnormalized scores assigned to vocabulary choices.",
        "softmax": "It converts those scores into a probability distribution.",
        "sampling": "It chooses a token stochastically from the adjusted distribution.",
        "greedy decoding": "It deterministically chooses the highest-scoring available token."
      }
    },
    {
      "id": "repeated-during-generation",
      "prompt": "In sampling-based decoding, which concepts are revisited each time another token is generated?",
      "explanation": "At each sampling step, the available context is processed again, attention weights and output scores are computed, probabilities are formed, one token is sampled, and the expanded sequence becomes input to the next step.",
      "targets": [
        "context window",
        "attention weight",
        "logits",
        "softmax",
        "sampling",
        "autoregressive loop"
      ],
      "reasons": {
        "context window": "The prompt plus generated tokens are reconsidered within the model's length limit.",
        "attention weight": "Attention relationships are computed for the current sequence.",
        "logits": "A fresh set of next-token scores is produced.",
        "softmax": "Those scores become a fresh probability distribution.",
        "sampling": "A decoding choice is made for the current step.",
        "autoregressive loop": "It feeds the chosen token back into the sequence and repeats the process."
      }
    },
    {
      "id": "decoding-is-a-policy",
      "prompt": "Which concepts show that model scores and the policy used to emit text are related but not identical?",
      "explanation": "Logits and softmax describe the model's next-token distribution. Greedy decoding, sampling, and temperature determine how that distribution is used, while the autoregressive loop repeats the selected policy over time.",
      "targets": [
        "logits",
        "softmax",
        "greedy decoding",
        "sampling",
        "temperature",
        "autoregressive loop"
      ],
      "reasons": {
        "logits": "They are scores produced by the model before a decoding policy is applied.",
        "softmax": "It converts scores into the distribution consumed by decoding.",
        "greedy decoding": "It selects the highest-probability token deterministically.",
        "sampling": "It makes a stochastic selection from a distribution.",
        "temperature": "It reshapes the distribution before selection without retraining the model.",
        "autoregressive loop": "It repeatedly applies the model and decoding policy to an expanding sequence."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Connect token generation to the broader learning workflow and the neural computations underneath it."
    },
    "entries": [
      {
        "id": "learning-from-examples",
        "reason": "Return to the general distinction between fitting on training data and evaluating behavior on held-out examples."
      },
      {
        "id": "neural-networks-layer-by-layer",
        "reason": "Unpack the forward computations and learned parameters that transformer layers are built from."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "One more token",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Give a language model the words “The concert starts at”. A tokenizer maps the text to tokens, which may be words, word fragments or punctuation. An embedding turns each token identity into a learned vector. Position information lets the transformer distinguish word order, and the context window bounds the sequence available for this prediction.\n\nIn self-attention, a query vector at the current position is compared with key vectors at eligible positions. The resulting attention weights determine how much of each corresponding value vector to mix into the current representation. This lets earlier text influence the prediction even when several words intervene.\n\nThe model outputs a score, or logit, for each token in its vocabulary. Softmax converts the scores into probabilities. Greedy decoding chooses the highest-scoring token. Sampling draws from the distribution, and temperature changes how concentrated that distribution is. After a choice such as “ noon”, the model incorporates that token into the context and predicts again. This autoregressive loop means two plausible first choices can lead to quite different sentences."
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
      "puzzleId": "how-language-models-generate-text",
      "puzzleRevision": "fnv1a32:0c66a6ad",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:tokenizer": {
          "x": 294.11,
          "y": 108.81,
          "pinned": false
        },
        "term:token": {
          "x": 257.7,
          "y": 193.4,
          "pinned": false
        },
        "term:embedding": {
          "x": 397.17,
          "y": 90.35,
          "pinned": false
        },
        "term:context window": {
          "x": 364.76,
          "y": 206.36,
          "pinned": false
        },
        "term:query vector": {
          "x": 634.75,
          "y": 241.95,
          "pinned": false
        },
        "term:key vector": {
          "x": 644.48,
          "y": 125.05,
          "pinned": false
        },
        "term:value vector": {
          "x": 744.84,
          "y": 185.75,
          "pinned": false
        },
        "term:attention weight": {
          "x": 744.97,
          "y": 321.94,
          "pinned": false
        },
        "term:vocabulary": {
          "x": 679.39,
          "y": 552.38,
          "pinned": false
        },
        "term:logits": {
          "x": 737.53,
          "y": 472.38,
          "pinned": false
        },
        "term:softmax": {
          "x": 780.91,
          "y": 550.03,
          "pinned": false
        },
        "term:next-token prediction": {
          "x": 614.37,
          "y": 422.05,
          "pinned": false
        },
        "term:greedy decoding": {
          "x": 276.89,
          "y": 426.79,
          "pinned": false
        },
        "term:sampling": {
          "x": 328.17,
          "y": 317.8,
          "pinned": false
        },
        "term:temperature": {
          "x": 220.63,
          "y": 309.71,
          "pinned": false
        },
        "term:positional encoding": {
          "x": 511.01,
          "y": 165.12,
          "pinned": false
        },
        "term:transformer": {
          "x": 827.87,
          "y": 426.01,
          "pinned": false
        },
        "term:autoregressive loop": {
          "x": 459.84,
          "y": 336.88,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2681.23,
        "score": 2681.2277126248096
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:36:01.909Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "how-language-models-generate-text",
      "puzzleRevision": "fnv1a32:0c66a6ad",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 224.17,
          "pinned": false
        },
        "cluster:1": {
          "x": 260.92,
          "y": 398,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 571.83,
          "pinned": false
        },
        "cluster:3": {
          "x": 789.08,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:positional encoding": {
          "x": 319.42,
          "y": 237.54,
          "pinned": false
        },
        "term:transformer": {
          "x": 319.42,
          "y": 558.46,
          "pinned": false
        },
        "term:autoregressive loop": {
          "x": 593.23,
          "y": 378.2,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "tokenizer",
          "token",
          "embedding",
          "context window"
        ],
        "cluster:1": [
          "query vector",
          "key vector",
          "value vector",
          "attention weight"
        ],
        "cluster:2": [
          "vocabulary",
          "logits",
          "softmax",
          "next-token prediction"
        ],
        "cluster:3": [
          "greedy decoding",
          "sampling",
          "temperature"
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
        "totalLength": 438.8394047013325
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:36:03.990Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "how-language-models-generate-text",
      "puzzleRevision": "fnv1a32:0c66a6ad",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:tokenizer": {
          "x": 463.97,
          "y": 22
        },
        "term:token": {
          "x": 322.25,
          "y": 120.63
        },
        "term:embedding": {
          "x": 538.41,
          "y": 157.69
        },
        "term:context window": {
          "x": 420.64,
          "y": 137.78
        },
        "term:query vector": {
          "x": 902.2,
          "y": 318.73
        },
        "term:key vector": {
          "x": 833.68,
          "y": 423.96
        },
        "term:value vector": {
          "x": 880.52,
          "y": 377.96
        },
        "term:attention weight": {
          "x": 586.65,
          "y": 279.53
        },
        "term:vocabulary": {
          "x": 320.46,
          "y": 424.42
        },
        "term:logits": {
          "x": 373.11,
          "y": 514.14
        },
        "term:softmax": {
          "x": 346.51,
          "y": 463.41
        },
        "term:next-token prediction": {
          "x": 449.06,
          "y": 369.84
        },
        "term:greedy decoding": {
          "x": 73.17,
          "y": 342.41
        },
        "term:sampling": {
          "x": 172.15,
          "y": 425.59
        },
        "term:temperature": {
          "x": 99.89,
          "y": 206.18
        },
        "term:positional encoding": {
          "x": 726.22,
          "y": 138
        },
        "term:transformer": {
          "x": 644.59,
          "y": 408.91
        },
        "term:autoregressive loop": {
          "x": 414.36,
          "y": 274.48
        },
        "cluster:0": {
          "x": 435.05,
          "y": 69.28
        },
        "cluster:1": {
          "x": 750.92,
          "y": 303.13
        },
        "cluster:2": {
          "x": 477.08,
          "y": 412.91
        },
        "cluster:3": {
          "x": 240.03,
          "y": 288.75
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:36:06.037Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:35:59.626Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
