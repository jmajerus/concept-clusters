// Generated from content/puzzles/drivers-of-economic-growth.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "drivers-of-economic-growth",
  "title": "Drivers of Economic Growth — Why Living Standards Rise",
  "category": "economics",
  "subcategories": {
    "economics": "macroeconomics"
  },
  "info": {
    "text": "Long-run growth in living standards is growth in labor productivity, raised by deepening human and physical capital and by technology — invention put to work at scale — while compounding makes small rate differences into vast income gaps and powers followers' catch-up.",
    "citations": [
      {
        "title": "Principles of Economics 3e, §20.2 Labor Productivity and Economic Growth",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/20-2-labor-productivity-and-economic-growth"
      },
      {
        "title": "Principles of Economics 3e, §20.3 Components of Economic Growth",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/20-3-components-of-economic-growth"
      },
      {
        "title": "Principles of Economics 3e, §20.4 Economic Convergence",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/20-4-economic-convergence"
      },
      {
        "title": "Capital in the Twenty-First Century (the r > g argument: capital's returns outpacing growth concentrate wealth)",
        "author": "Thomas Piketty (trans. Arthur Goldhammer)",
        "publisher": "Harvard University Press",
        "year": "2014",
        "url": "https://en.wikipedia.org/wiki/Capital_in_the_Twenty-First_Century"
      },
      {
        "title": "Prebisch–Singer hypothesis / dependency theory — Raúl Prebisch and Hans Singer on the structurally declining terms of trade of the periphery",
        "url": "https://en.wikipedia.org/wiki/Prebisch%E2%80%93Singer_hypothesis"
      }
    ]
  },
  "clusters": [
    {
      "id": "headline",
      "name": "The headline",
      "color": "teal",
      "fact": "Long-run economic growth means average living standards rising — tracked as GDP per capita, output per person, climbing over decades rather than quarters. The rate matters more than any single year's level: it is the growth rate itself that compounds.",
      "terms": [
        "GDP per capita",
        "economic growth"
      ],
      "seeds": [
        "GDP per capita"
      ],
      "termInfo": {
        "GDP per capita": "Total output divided by population — the standard gauge of average living standards, and the number long-run growth is about raising.",
        "economic growth": {
          "text": "The long-run rise in output, measured over decades rather than quarters; its rate is what compounds. Piketty's caveat complicates the headline: when the return on capital (r) exceeds the growth rate (g), inherited wealth concentrates faster than output grows — so growth alone does not guarantee widely shared living standards.",
          "links": [
            {
              "href": "https://en.wikipedia.org/wiki/Capital_in_the_Twenty-First_Century",
              "label": "Piketty, Capital in the Twenty-First Century"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/20-2-labor-productivity-and-economic-growth",
            "label": "OpenStax: Labor Productivity and Economic Growth"
          },
          {
            "href": "wiki:Economic growth"
          }
        ]
      }
    },
    {
      "id": "capital-deepening",
      "name": "Accumulation: capital made deeper",
      "color": "blue",
      "fact": "When society raises capital per person — machines and structures, or the skills and knowledge of its workers — the result is capital deepening, paid for by saving and investment. Investment now pays off in higher productivity later; but each additional layer of capital adds less growth than the one before.",
      "terms": [
        "physical capital deepening",
        "human capital deepening",
        "saving and investment"
      ],
      "seeds": [
        "physical capital deepening",
        "saving and investment"
      ],
      "termInfo": {
        "human capital deepening": "Raising the skills, knowledge, and expertise each worker carries — the human half of capital deepening, from education and experience.",
        "physical capital deepening": "Raising the capital per person in machines, structures, and infrastructure — the result when society invests in more of it.",
        "saving and investment": "The financing of capital deepening: resources set aside now become capital later — investment now pays off in higher productivity in the future."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/20-3-components-of-economic-growth",
            "label": "OpenStax: Components of Economic Growth"
          },
          {
            "href": "wiki:Human capital"
          }
        ]
      }
    },
    {
      "id": "new-ways",
      "name": "New ways of producing",
      "color": "amber",
      "fact": "Not all growth is accumulation. Technology — the joker in the deck — combines invention, an advance in knowledge, with innovation, putting knowledge to work, including new ways of organizing work. And applying it at scale brings economies of scale: the cost advantages that size itself confers, like an industrial oven against a residential one.",
      "terms": [
        "technology",
        "invention",
        "innovation",
        "economies of scale"
      ],
      "seeds": [
        "technology",
        "innovation"
      ],
      "termInfo": {
        "economies of scale": "The cost advantages industries obtain due to size — an industrial oven against a residential one; one of labor productivity's drivers.",
        "invention": "An advance in knowledge — the first moment of technological change.",
        "innovation": "Putting invention to work, including new ways of organizing work itself — the second moment of technological change.",
        "technology": "The combination of invention and innovation — the joker in the deck, so broad it includes new ways of organizing work and innovative institutions."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/20-2-labor-productivity-and-economic-growth",
            "label": "OpenStax: Labor Productivity and Economic Growth"
          },
          {
            "href": "wiki:Innovation"
          }
        ]
      }
    },
    {
      "id": "catch-up",
      "name": "The catch-up question",
      "color": "magenta",
      "fact": "Economic convergence is the pattern in which lower-income economies grow faster than the high-income benchmark, helped by the advantages of backwardness — a country that is behind can apply existing technology cheaply — and by learning effects as countries copy market-friendly institutions. The fast followers do converge; for many economies the record runs the other way, and the gap has instead widened.",
      "terms": [
        "economic convergence",
        "advantages of backwardness",
        "learning effects",
        "high-income countries"
      ],
      "seeds": [
        "economic convergence",
        "high-income countries"
      ],
      "termInfo": {
        "advantages of backwardness": "A country that is behind has extra potential for catching up: it can apply existing technology cheaply instead of paying to invent it.",
        "economic convergence": {
          "text": "The pattern in which lower-income economies grow faster than high-income ones, closing part of the gap. Heavily qualified empirically: Pritchett's 'Divergence, Big Time' found massive absolute divergence between 1870 and 1990 — the richest-to-poorest income ratio rising from roughly 9:1 to 45:1 — which is why the persistence of the gap, and not only the catching up, is the live question.",
          "links": [
            {
              "href": "https://www.aeaweb.org/articles?id=10.1257/jep.11.3.3",
              "label": "Pritchett, 'Divergence, Big Time' (JEP 1997)"
            }
          ]
        },
        "high-income countries": "The benchmark group of the convergence story — the United States, Canada, the EU countries, Japan, and peers — growing around 1.7–2.7% a year in recent decades.",
        "learning effects": "Countries observing faster-growing peers can adopt market-friendly institutions — a second route by which followers speed up."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/20-4-economic-convergence",
            "label": "OpenStax: Economic Convergence"
          },
          {
            "href": "wiki:Convergence (economics)"
          }
        ]
      }
    },
    {
      "id": "accounting",
      "name": "The growth recipe on paper",
      "color": "olive",
      "fact": "The aggregate production function writes output as a function of its inputs — human capital, physical capital, and technology — and growth accounting divides the credit for growth among them. What the inputs cannot explain is the residual: the growth left over, which the accounting attributes to technology.",
      "terms": [
        "aggregate production function",
        "the residual"
      ],
      "seeds": [
        "aggregate production function"
      ],
      "termInfo": {
        "aggregate production function": "The accounting frame that writes output as a function of its inputs — human capital, physical capital, and technology; divided through by population, it becomes a per capita version.",
        "the residual": "What growth accounting cannot explain with measured inputs — the growth left over, attributed to technology."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/20-3-components-of-economic-growth",
            "label": "OpenStax: Components of Economic Growth"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-diminishing-returns",
      "term": "diminishing marginal returns",
      "clusters": [
        1,
        3
      ],
      "fact": "As societies keep adding capital per person, each layer buys less growth than the last — the diminishing marginal returns to deepening human and physical capital. That arithmetic is the sources' first argument for convergence: an economy far from the frontier has the most room left, so its extra layers still pay handsomely.",
      "info": "The constraint on accumulation that gives followers their speed.",
      "relationKind": "foundation",
      "idealTerms": [
        "physical capital deepening",
        "economic convergence"
      ]
    },
    {
      "id": "bridge-compound-growth",
      "term": "compound growth rate",
      "clusters": [
        0,
        3
      ],
      "fact": "Growth compounds: each year's rate multiplies a base that includes all past growth, so small annual differences — 7% versus 2% — become vast gaps in GDP per capita, and closing even part of the distance to high-income countries takes decades of sustained growth.",
      "info": "The arithmetic that makes rate differences into income gaps — and catch-up into a decades-long project.",
      "relationKind": "foundation",
      "idealTerms": [
        "GDP per capita",
        "high-income countries"
      ]
    },
    {
      "id": "bridge-labor-productivity",
      "term": "labor productivity",
      "clusters": [
        2,
        0
      ],
      "fact": "Labor productivity — the value each employed person creates per unit of input — is the engine of the headline: technological change and economies of scale raise it, and its growth rate is what moves GDP per capita, though the two are closely linked rather than identical.",
      "info": "The engine between new ways of producing and the living-standards headline.",
      "relationKind": "dynamic",
      "idealTerms": [
        "technology",
        "GDP per capita"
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
      "id": "swallowed-by-population",
      "prompt": "A country's output rises 3% a year while its population also grows 3% a year. Which of these reveals that living standards did not improve?",
      "explanation": "Total output did grow 3% — economic growth happened — but population grew just as fast, so output per person, the measure of average living standards, stood still. GDP per capita is the measure that separates growth people feel from growth that is merely arithmetic.",
      "targets": [
        "GDP per capita"
      ],
      "reasons": {
        "GDP per capita": "Output per person — unchanged when output and population grow at the same rate, however impressive the total looks."
      }
    },
    {
      "id": "making-capital-deeper",
      "prompt": "Which of these deepen a society's capital per person?",
      "explanation": "Deepening is the act of raising capital per person, and it comes in the two flavors the recipe names: more and better machines and structures, and more skill and knowledge in each worker. Saving and investment is the financing that makes deepening possible — the payment, not the deepening itself — and economies of scale is a size advantage, not accumulation.",
      "targets": [
        "physical capital deepening",
        "human capital deepening"
      ],
      "reasons": {
        "human capital deepening": "Raising the skills and knowledge each worker carries — capital of the human kind.",
        "physical capital deepening": "Raising the machines, structures, and infrastructure each worker has to work with."
      }
    },
    {
      "id": "two-moments-of-the-joker",
      "prompt": "A firm discovers a cheaper battery chemistry in its lab, then reorganizes its whole production line to build it. Which of these name the two moments of that story?",
      "explanation": "The lab result is invention — an advance in knowledge. Reorganizing production to use it is innovation, which the sources define broadly enough to include new ways of organizing work. Technology is the umbrella over both moments rather than a moment itself, and economies of scale is the cost advantage of applying things at size, not a step in the story.",
      "targets": [
        "invention",
        "innovation"
      ],
      "reasons": {
        "innovation": "Putting the advance to work — production reorganized, which includes new ways of organizing work.",
        "invention": "The advance in knowledge itself — the cheaper chemistry discovered in the lab."
      }
    },
    {
      "id": "why-followers-run-faster",
      "prompt": "Lower-income economies tend to grow faster than the frontier. Which of these are the sources' named reasons a country behind can catch up?",
      "explanation": "All three named reasons come from the sources' case for convergence. Diminishing marginal returns mean the follower's extra layers of capital still pay handsomely while the leader's barely do; the advantages of backwardness let a follower apply existing technology cheaply instead of inventing it; and learning effects let it copy market-friendly institutions from those who ran the experiments first. Economic convergence is the pattern these produce, not one of the reasons; high-income countries are the benchmark being caught.",
      "targets": [
        "advantages of backwardness",
        "diminishing marginal returns",
        "learning effects"
      ],
      "reasons": {
        "advantages of backwardness": "Being behind means existing technology can be adopted cheaply rather than invented.",
        "diminishing marginal returns": "The leader's extra layers of capital buy little growth; the follower's still buy a lot.",
        "learning effects": "Watching faster-growing peers makes market-friendly institutions available to copy."
      }
    },
    {
      "id": "what-compounding-does",
      "prompt": "Two economies start equally poor. One grows 7% a year, the other 2%. Which of these describe what compounding does to the gap between them?",
      "explanation": "Compounding multiplies each year's growth by a base that already includes past growth, so the 7% economy's lead does not add — it snowballs: the gap in GDP per capita opens wider every year, and what the fast economy is doing has a name, economic convergence — the pattern of lower-income economies growing faster than the benchmark. The same arithmetic is why the sources warn that catching up takes decades even at these rates.",
      "targets": [
        "compound growth rate",
        "GDP per capita",
        "economic convergence"
      ],
      "reasons": {
        "compound growth rate": "The arithmetic itself: growth multiplied onto a base that includes all past growth.",
        "economic convergence": "What the fast one is doing — growing faster than the benchmark, which is the pattern compounding makes visible.",
        "GDP per capita": "The quantity the widening gap opens in — output per person, the living-standards measure."
      }
    },
    {
      "id": "the-residual",
      "prompt": "Growth accounting explains part of an economy's growth with its measured inputs. Which of these names what the inputs cannot explain?",
      "explanation": "The measured inputs — human capital, physical capital — explain part of the growth, and what they cannot explain is the residual, the leftover that accounting then attributes to technology. The aggregate production function is excluded: it is the frame doing the explaining, not the leftover the frame leaves behind.",
      "targets": [
        "the residual"
      ],
      "reasons": {
        "the residual": "The growth left over after the measured inputs take their credit — attributed to technology."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "measuring-the-economy",
        "reason": "How GDP per capita — the headline of this board — is measured from the year's output."
      },
      {
        "id": "business-cycles-and-stabilization",
        "reason": "The short-run swings around the long-run trend this board explains."
      },
      {
        "id": "money-and-central-banking",
        "reason": "How saving becomes investment through the banking system that creates money."
      },
      {
        "id": "the-marxian-critique",
        "reason": "The counterpoint: growth read as accumulation's compulsion, and convergence questioned from the dependency side."
      },
      {
        "id": "requiem-for-the-american-dream",
        "reason": "The critic's account of where four decades of growth's gains went, and by whose design."
      },
      {
        "id": "the-critics-of-capitalism",
        "reason": "Prebisch's center-periphery critique and dependency theory — the structural counterpoint to the convergence story told here."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "For most of human history, most people lived near subsistence — and then, within the last two centuries, average living standards in some countries multiplied many times over. Explaining that escape is the economics of long-run growth, and it turns out the explanation has a short list of ingredients and one powerful piece of arithmetic.\r\n\r\n## The headline\r\n\r\nLong-run **economic growth** is tracked as **GDP per capita** — total output divided by population — because what matters for living standards is output per person, not output alone. And the arithmetic that governs it is compounding: a **compound growth rate** multiplies each year's growth by a base that already includes past growth, so small annual differences — 7% here, 2% there — become vast gaps over a generation.\r\n\r\n## Accumulation: capital made deeper\r\n\r\nThe first ingredient is accumulation. When society raises capital per person — **physical capital deepening** in machines and structures, **human capital deepening** in the skills and knowledge of its workforce — productivity rises. It is financed by **saving and investment**: investment now pays off in higher productivity later. But accumulation buys less as it goes: each additional layer of capital adds less growth than the one before — diminishing marginal returns — which is why deepening alone cannot carry an economy to the top.\r\n\r\n## New ways of producing\r\n\r\nThe second ingredient is not accumulation at all. **Technology** — the joker in the deck — combines **invention**, an advance in knowledge, with **innovation**, putting that knowledge to work, including new ways of organizing work itself. Applying it at scale brings **economies of scale**, the cost advantages that size confers. In growth accounting, whatever the measured inputs cannot explain — **the residual** of the **aggregate production function** — is credited to exactly this channel.\r\n\r\n## The catch-up question\r\n\r\nIf capital deepening runs into diminishing returns, how do poorer economies ever catch the rich ones? Through **economic convergence**: because they are further from the frontier, followers enjoy the **advantages of backwardness** — they can apply existing technology cheaply instead of inventing it — and **learning effects**, copying market-friendly institutions from those who ran the experiments first. Convergence is real but slow, and it works only where economic and educational institutions let it.\r\n\r\nThe through-lines: **labor productivity** — output per worker-hour — is the engine connecting the ingredients to the headline, since technological change and scale raise it and its growth is what lifts GDP per capita. Diminishing marginal returns to accumulation are the constraint that gives followers their speed. And compounding is the reason none of this is a quiet story: small differences in growth rates are the difference between staying put and joining the modern world."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode (GLM 5.3 Flash)",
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
      "puzzleId": "drivers-of-economic-growth",
      "puzzleRevision": "fnv1a32:f91d5864",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:GDP per capita": {
          "x": 896.75,
          "y": 399.94,
          "pinned": false
        },
        "term:economic growth": {
          "x": 990.75,
          "y": 297.32,
          "pinned": false
        },
        "term:physical capital deepening": {
          "x": 505.44,
          "y": 204.62,
          "pinned": false
        },
        "term:human capital deepening": {
          "x": 306.13,
          "y": 169.65,
          "pinned": false
        },
        "term:saving and investment": {
          "x": 425.01,
          "y": 25.84,
          "pinned": false
        },
        "term:technology": {
          "x": 805.64,
          "y": 130.22,
          "pinned": false
        },
        "term:invention": {
          "x": 808.57,
          "y": 23,
          "pinned": false
        },
        "term:innovation": {
          "x": 712.02,
          "y": 70.58,
          "pinned": false
        },
        "term:economies of scale": {
          "x": 692.03,
          "y": 205.31,
          "pinned": false
        },
        "term:economic convergence": {
          "x": 561.46,
          "y": 392.71,
          "pinned": false
        },
        "term:advantages of backwardness": {
          "x": 643.58,
          "y": 567.28,
          "pinned": false
        },
        "term:learning effects": {
          "x": 468.42,
          "y": 524.59,
          "pinned": false
        },
        "term:high-income countries": {
          "x": 738.56,
          "y": 395.8,
          "pinned": false
        },
        "term:aggregate production function": {
          "x": 144.95,
          "y": 307.07,
          "pinned": false
        },
        "term:the residual": {
          "x": 152.91,
          "y": 130.1,
          "pinned": false
        },
        "term:diminishing marginal returns": {
          "x": 363.55,
          "y": 370.24,
          "pinned": false
        },
        "term:compound growth rate": {
          "x": 837,
          "y": 543.07,
          "pinned": false
        },
        "term:labor productivity": {
          "x": 843.53,
          "y": 260.99,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3119.22,
        "score": 3119.219727696259
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-21T07:28:54.397Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "drivers-of-economic-growth",
      "puzzleRevision": "fnv1a32:f91d5864",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 893.68,
          "y": 269.29,
          "pinned": false
        },
        "cluster:1": {
          "x": 330.95,
          "y": 515.59,
          "pinned": false
        },
        "cluster:2": {
          "x": 796.38,
          "y": 491.81,
          "pinned": false
        },
        "cluster:3": {
          "x": 488.39,
          "y": 155.55,
          "pinned": false
        },
        "cluster:4": {
          "x": 140.6,
          "y": 307.77,
          "pinned": false
        }
      },
      "bridges": {
        "term:diminishing marginal returns": {
          "x": 457.71,
          "y": 355.47,
          "pinned": false
        },
        "term:compound growth rate": {
          "x": 719.03,
          "y": 212.42,
          "pinned": false
        },
        "term:labor productivity": {
          "x": 691.33,
          "y": 336.52,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "GDP per capita",
          "economic growth"
        ],
        "cluster:1": [
          "physical capital deepening",
          "human capital deepening",
          "saving and investment"
        ],
        "cluster:2": [
          "technology",
          "invention",
          "innovation",
          "economies of scale"
        ],
        "cluster:3": [
          "economic convergence",
          "advantages of backwardness",
          "learning effects",
          "high-income countries"
        ],
        "cluster:4": [
          "aggregate production function",
          "the residual"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "economic growth",
          "GDP per capita"
        ],
        "cluster:1": [
          "saving and investment",
          "physical capital deepening",
          "human capital deepening"
        ],
        "cluster:2": [
          "technology",
          "economies of scale",
          "innovation",
          "invention"
        ],
        "cluster:3": [
          "learning effects",
          "high-income countries",
          "advantages of backwardness",
          "economic convergence"
        ],
        "cluster:4": [
          "aggregate production function",
          "the residual"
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
        "totalLength": 853.0698281324796
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-22T00:35:19.124Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "drivers-of-economic-growth",
      "puzzleRevision": "fnv1a32:f91d5864",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:GDP per capita": {
          "x": 455.62,
          "y": 516.21
        },
        "term:economic growth": {
          "x": 221.62,
          "y": 644.98
        },
        "term:physical capital deepening": {
          "x": 668.03,
          "y": 172.45
        },
        "term:human capital deepening": {
          "x": 837.87,
          "y": 53.04
        },
        "term:saving and investment": {
          "x": 973.85,
          "y": 180.55
        },
        "term:technology": {
          "x": 641.52,
          "y": 546.01
        },
        "term:invention": {
          "x": 940.98,
          "y": 555.09
        },
        "term:innovation": {
          "x": 862.74,
          "y": 644.98
        },
        "term:economies of scale": {
          "x": 684.77,
          "y": 651.99
        },
        "term:economic convergence": {
          "x": 435.17,
          "y": 162.47
        },
        "term:advantages of backwardness": {
          "x": 101.9,
          "y": 323.64
        },
        "term:learning effects": {
          "x": 132.43,
          "y": 133.18
        },
        "term:high-income countries": {
          "x": 324.39,
          "y": 367.84
        },
        "term:aggregate production function": {
          "x": 289.19,
          "y": 22
        },
        "term:the residual": {
          "x": 684.77,
          "y": 22
        },
        "term:diminishing marginal returns": {
          "x": 559.91,
          "y": 314.69
        },
        "term:compound growth rate": {
          "x": 212.25,
          "y": 483.32
        },
        "term:labor productivity": {
          "x": 444.21,
          "y": 646.98
        },
        "cluster:0": {
          "x": 316.03,
          "y": 579.75
        },
        "cluster:1": {
          "x": 874.36,
          "y": 283.01
        },
        "cluster:2": {
          "x": 777.51,
          "y": 496.92
        },
        "cluster:3": {
          "x": 271.88,
          "y": 226.47
        },
        "cluster:4": {
          "x": 513.98,
          "y": 22
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-10-22T00:35:01.478Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-10-22T00:35:21.986Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
