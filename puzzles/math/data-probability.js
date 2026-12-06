// Generated from content/puzzles/data-probability.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "data-probability",
  "title": "Data & probability",
  "category": "math",
  "info": {
    "text": "Data, chance, and visual representation are connected tools for describing patterns, uncertainty, and evidence.",
    "links": [
      {
        "href": "wiki:Statistics"
      }
    ],
    "citations": [
      {
        "title": "Statistics",
        "url": "https://en.wikipedia.org/wiki/Statistics"
      },
      {
        "title": "Probability",
        "url": "https://en.wikipedia.org/wiki/Probability"
      },
      {
        "title": "Histogram",
        "url": "https://en.wikipedia.org/wiki/Histogram"
      }
    ]
  },
  "clusters": [
    {
      "id": "statistics",
      "name": "Statistics",
      "color": "teal",
      "fact": "Statistics summarizes a data set through its center, spread, and unusual values, helping distinguish a pattern from an individual observation.",
      "terms": [
        "data set",
        "mean",
        "median",
        "mode",
        "range",
        "outlier",
        "frequency"
      ],
      "seeds": [
        "mean",
        "median"
      ],
      "termInfo": {
        "mean": {
          "text": "The arithmetic average: the sum of the values divided by the number of values.",
          "links": [
            {
              "href": "wiki:Arithmetic mean"
            }
          ]
        },
        "median": {
          "text": "The middle value when observations are ordered, or the average of the two middle values.",
          "links": [
            {
              "href": "wiki:Median"
            }
          ]
        },
        "range": {
          "text": "The difference between the greatest and least observed values, measuring how widely the data extends.",
          "links": [
            {
              "href": "wiki:Range (statistics)"
            }
          ]
        },
        "mode": {
          "text": "The value or values that occur most often in a data set.",
          "links": [
            {
              "href": "wiki:Mode (statistics)"
            }
          ]
        },
        "data set": {
          "text": "A collection of related observations or measurements treated together for analysis.",
          "links": [
            {
              "href": "wiki:Data set"
            }
          ]
        },
        "outlier": {
          "text": "An observation unusually far from most other observations in a data set.",
          "links": [
            {
              "href": "wiki:Outlier"
            }
          ]
        },
        "frequency": {
          "text": "The number of times a value or outcome occurs in a data set.",
          "links": [
            {
              "href": "wiki:Frequency (statistics)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Statistics"
          }
        ]
      }
    },
    {
      "id": "probability",
      "name": "Probability",
      "color": "blue",
      "fact": "Probability assigns values from 0 to 1 to possible events, using a clearly defined experiment, outcomes, and sample space.",
      "terms": [
        "experiment",
        "outcome",
        "event",
        "sample space",
        "probability"
      ],
      "seeds": [
        "outcome",
        "event"
      ],
      "termInfo": {
        "outcome": {
          "text": "A single possible result of an experiment or trial.",
          "links": [
            {
              "href": "wiki:Outcome (probability)"
            }
          ]
        },
        "event": {
          "text": "A set of one or more outcomes, such as rolling an even number on a die.",
          "links": [
            {
              "href": "wiki:Event (probability theory)"
            }
          ]
        },
        "sample space": {
          "text": "The complete set of all possible outcomes of an experiment.",
          "links": [
            {
              "href": "wiki:Sample space"
            }
          ]
        },
        "experiment": {
          "text": "A repeatable procedure or situation that produces outcomes, such as rolling a die.",
          "links": [
            {
              "href": "wiki:Experiment (probability theory)"
            }
          ]
        },
        "probability": {
          "text": "A number from 0 to 1 describing how likely an event is, with 0 impossible and 1 certain.",
          "links": [
            {
              "href": "wiki:Probability"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Probability"
          }
        ]
      }
    },
    {
      "id": "graphs-charts",
      "name": "Graphs & charts",
      "color": "amber",
      "fact": "Graphs and charts encode data through position, size, shape, or connection, choosing a form that suits the comparison or relationship being shown.",
      "terms": [
        "data point",
        "axis",
        "bar chart",
        "histogram",
        "scatter plot",
        "line graph"
      ],
      "seeds": [
        "bar chart",
        "histogram"
      ],
      "termInfo": {
        "bar chart": {
          "text": "A chart that compares category values using the lengths or heights of separate bars.",
          "links": [
            {
              "href": "wiki:Bar chart"
            }
          ]
        },
        "histogram": {
          "text": "A chart that groups numerical values into intervals and shows the frequency in each interval.",
          "links": [
            {
              "href": "wiki:Histogram"
            }
          ]
        },
        "scatter plot": {
          "text": "A graph of paired numerical observations, useful for seeing association and variation between two variables.",
          "links": [
            {
              "href": "wiki:Scatter plot"
            }
          ]
        },
        "line graph": {
          "text": "A chart connecting data points in an order, often to show change across time.",
          "links": [
            {
              "href": "wiki:Line chart"
            }
          ]
        },
        "data point": {
          "text": "One plotted observation, represented by a mark whose position or shape encodes values.",
          "links": [
            {
              "href": "wiki:Unit of observation"
            }
          ]
        },
        "axis": {
          "text": "A reference line on a graph used to locate or compare values in one dimension.",
          "links": [
            {
              "href": "wiki:Cartesian coordinate system"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Chart"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "sample",
      "term": "sample",
      "clusters": [
        0,
        1
      ],
      "fact": "A sample is the subset actually observed; statistics summarizes it, while probability models how sampling can produce different subsets from a population.",
      "info": {
        "text": "A subset drawn from a larger population, with probability describing the process and statistics describing the resulting observations.",
        "links": [
          {
            "href": "wiki:Sampling (statistics)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "data set",
        "experiment"
      ]
    },
    {
      "id": "distribution",
      "term": "distribution",
      "clusters": [
        1,
        2
      ],
      "fact": "A distribution describes how often values occur or how probable outcomes are, and graphs turn that description into a visible shape.",
      "info": {
        "text": "A mathematical description of the frequencies or probabilities associated with possible values or outcomes.",
        "links": [
          {
            "href": "wiki:Probability distribution"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "probability",
        "histogram"
      ]
    }
  ],
  "lenses": [
    {
      "id": "center-versus-spread",
      "prompt": "Which statistical summaries describe the center or typical location of a data set rather than its spread?",
      "explanation": "Mean, median, and mode are three different ways to summarize central tendency. Range measures spread, and an outlier is one observation rather than a summary of the whole set.",
      "targets": [
        "mean",
        "median",
        "mode"
      ]
    },
    {
      "id": "probability-structure",
      "prompt": "Which concepts define what can happen in a probability experiment before chance is calculated?",
      "explanation": "An experiment produces outcomes; an event is a set of outcomes; and the sample space contains every possible outcome. Probability is the number assigned afterward, while frequency comes from observed repetition.",
      "targets": [
        "experiment",
        "outcome",
        "event",
        "sample space"
      ]
    },
    {
      "id": "showing-distribution",
      "prompt": "Which visual forms are especially suited to showing how observations are distributed or how two numerical quantities vary together?",
      "explanation": "A histogram shows frequencies across numerical intervals, while a scatter plot shows paired numerical observations. Bar charts compare categories, and line graphs emphasize an ordered sequence or trend.",
      "targets": [
        "histogram",
        "scatter plot"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Statistics, probability, and data visualization answer different but connected questions. Statistics starts with a **data set**: a collection of observations we want to describe. The **mean** averages the values, the **median** finds the middle, and the **mode** identifies the most frequent value. These measures summarize the center in different ways. The **range** instead measures spread from lowest to highest, while an **outlier** is one observation unusually far from the rest.\n\nProbability shifts from describing observations to reasoning about what may happen. An **experiment** produces **outcomes**; the complete set of possible outcomes is its **sample space**. An **event** is a chosen set of outcomes, and its **probability** is a number from 0 to 1. If a fair die is rolled, the sample space has six outcomes, while “an even number” is the event made from 2, 4, and 6. Its probability is three out of six. **Frequency** is different: it counts how often an outcome actually occurs across repeated trials.\n\nA **sample** connects these ideas. Statistics can summarize the observations in a sample, while probability helps explain what samples a population could produce and how often. Population patterns are therefore not guessed from one example alone; repeated or well-designed samples reveal how stable a claim is.\n\nGraphs make both observed data and probability models visible. A **bar chart** compares separate categories. A **histogram** groups numerical values into intervals and shows frequency, exposing the shape of a distribution. A **scatter plot** pairs two numerical values to reveal association, and a **line graph** emphasizes an ordered sequence, often change over time. Axes define the measured directions, while each data point encodes an observation.\n\n::: {.note .insight}\nStatistics describes what was observed, probability models what could happen, and graphs reveal patterns in either—but the chart must match the structure of the data.\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Sonnet 5)"
      },
      {
        "name": "GitHub Copilot"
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
      "puzzleId": "data-probability",
      "puzzleRevision": "fnv1a32:1632a906",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:data set": {
          "x": 652.46,
          "y": 246.69,
          "pinned": false
        },
        "term:mean": {
          "x": 727.52,
          "y": 205.12,
          "pinned": false
        },
        "term:median": {
          "x": 755.55,
          "y": 130.73,
          "pinned": false
        },
        "term:mode": {
          "x": 821.58,
          "y": 175,
          "pinned": false
        },
        "term:range": {
          "x": 723.23,
          "y": 300.56,
          "pinned": false
        },
        "term:outlier": {
          "x": 794.76,
          "y": 253.18,
          "pinned": false
        },
        "term:frequency": {
          "x": 661.47,
          "y": 145.54,
          "pinned": false
        },
        "term:experiment": {
          "x": 555.22,
          "y": 398.97,
          "pinned": false
        },
        "term:outcome": {
          "x": 557.68,
          "y": 500.48,
          "pinned": false
        },
        "term:event": {
          "x": 586.5,
          "y": 581.29,
          "pinned": false
        },
        "term:sample space": {
          "x": 484.96,
          "y": 580.12,
          "pinned": false
        },
        "term:probability": {
          "x": 460.21,
          "y": 462.25,
          "pinned": false
        },
        "term:data point": {
          "x": 155.54,
          "y": 321.14,
          "pinned": false
        },
        "term:axis": {
          "x": 233.7,
          "y": 369.86,
          "pinned": false
        },
        "term:bar chart": {
          "x": 256.77,
          "y": 283.96,
          "pinned": false
        },
        "term:histogram": {
          "x": 359.26,
          "y": 262.54,
          "pinned": false
        },
        "term:scatter plot": {
          "x": 287.27,
          "y": 173.96,
          "pinned": false
        },
        "term:line graph": {
          "x": 176.35,
          "y": 212.11,
          "pinned": false
        },
        "term:sample": {
          "x": 633.38,
          "y": 339.18,
          "pinned": false
        },
        "term:distribution": {
          "x": 376.82,
          "y": 375.34,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2152.01,
        "score": 2152.0069331862396
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-02T07:26:15.720Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "data-probability",
      "puzzleRevision": "fnv1a32:1632a906",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 758.77,
          "y": 389.19,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 175.62,
          "pinned": false
        },
        "cluster:2": {
          "x": 201.23,
          "y": 389.19,
          "pinned": false
        }
      },
      "bridges": {
        "term:sample": {
          "x": 649.24,
          "y": 210.34,
          "pinned": false
        },
        "term:distribution": {
          "x": 285.46,
          "y": 227.25,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "data set",
          "mean",
          "median",
          "mode",
          "range",
          "outlier",
          "frequency"
        ],
        "cluster:1": [
          "experiment",
          "outcome",
          "event",
          "sample space",
          "probability"
        ],
        "cluster:2": [
          "data point",
          "axis",
          "bar chart",
          "histogram",
          "scatter plot",
          "line graph"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "mode",
          "median",
          "outlier",
          "frequency",
          "data set",
          "range",
          "mean"
        ],
        "cluster:1": [
          "outcome",
          "experiment",
          "sample space",
          "probability",
          "event"
        ],
        "cluster:2": [
          "histogram",
          "data point",
          "scatter plot",
          "line graph",
          "bar chart",
          "axis"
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
        "totalLength": 593.3844244557098
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-02T07:26:15.744Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "data-probability",
      "puzzleRevision": "fnv1a32:1632a906",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:data set": {
          "x": 567.98,
          "y": 447.97
        },
        "term:mean": {
          "x": 765.62,
          "y": 316.29
        },
        "term:median": {
          "x": 799.57,
          "y": 392.56
        },
        "term:mode": {
          "x": 824.64,
          "y": 472.21
        },
        "term:range": {
          "x": 745.04,
          "y": 483.16
        },
        "term:outlier": {
          "x": 728.19,
          "y": 571.37
        },
        "term:frequency": {
          "x": 628.2,
          "y": 549.29
        },
        "term:experiment": {
          "x": 396.49,
          "y": 448.52
        },
        "term:outcome": {
          "x": 265.74,
          "y": 548.78
        },
        "term:event": {
          "x": 180.05,
          "y": 482.95
        },
        "term:sample space": {
          "x": 165.37,
          "y": 375.48
        },
        "term:probability": {
          "x": 369.83,
          "y": 333.36
        },
        "term:data point": {
          "x": 535.21,
          "y": 26.57
        },
        "term:axis": {
          "x": 631.11,
          "y": 22
        },
        "term:bar chart": {
          "x": 724.04,
          "y": 22
        },
        "term:histogram": {
          "x": 501.5,
          "y": 172.55
        },
        "term:scatter plot": {
          "x": 794.53,
          "y": 116.72
        },
        "term:line graph": {
          "x": 738.29,
          "y": 224.2
        },
        "term:sample": {
          "x": 485.73,
          "y": 398.39
        },
        "term:distribution": {
          "x": 486.35,
          "y": 289.69
        },
        "cluster:0": {
          "x": 669.06,
          "y": 408.08
        },
        "cluster:1": {
          "x": 282.5,
          "y": 417.51
        },
        "cluster:2": {
          "x": 627.78,
          "y": 154.31
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-02T07:26:15.766Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-02T07:26:15.697Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
