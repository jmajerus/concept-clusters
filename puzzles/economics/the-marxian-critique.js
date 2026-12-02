// Generated from content/puzzles/the-marxian-critique.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-marxian-critique",
  "title": "The Marxian Critique — Reading the Same Economy Against the Grain",
  "category": "economics",
  "subcategories": {
    "economics": "macroeconomics"
  },
  "info": {
    "text": "The Marxian tradition reads the same economy the orthodox boards measure — money, growth, cycles, wages — as a class system built on exploitation: value extracted at the core, misted over by the commodity form, accumulated until it breaks, and contested by a struggle whose proposed resolution is socialism.",
    "citations": [
      {
        "title": "Karl Marx",
        "publisher": "Stanford Encyclopedia of Philosophy",
        "url": "https://plato.stanford.edu/entries/marx/"
      },
      {
        "title": "Alienation",
        "publisher": "Stanford Encyclopedia of Philosophy",
        "url": "https://plato.stanford.edu/entries/alienation/"
      },
      {
        "title": "Socialism",
        "publisher": "Stanford Encyclopedia of Philosophy",
        "url": "https://plato.stanford.edu/entries/socialism/"
      },
      {
        "title": "Monopoly Capital: An Essay on the American Economic and Social Order (the Monthly Review school's monopoly-stagnation heir to this critique)",
        "author": "Paul A. Baran and Paul M. Sweezy",
        "publisher": "Monthly Review Press",
        "year": "1966",
        "url": "https://en.wikipedia.org/wiki/Monopoly_Capital"
      }
    ]
  },
  "clusters": [
    {
      "id": "value-exploitation",
      "name": "Value and exploitation",
      "color": "teal",
      "fact": "For Marx, exploitation is not cheating but the wage system working exactly as designed. The worker sells labor power — the ability to work — as a commodity, is paid its cost, and produces more value than that cost: necessary labor covers the wage, and the rest is surplus value, the source of profit.",
      "terms": [
        "labor power",
        "surplus value",
        "exploitation",
        "necessary labor"
      ],
      "seeds": [
        "surplus value",
        "exploitation"
      ],
      "termInfo": {
        "exploitation": "In the technical Marxian sense: the appropriation of surplus labor. Not fraud, but the normal operation of a wage relation between capital and those who own only their capacity to work.",
        "labor power": "The worker's ability to work, treated as a commodity — the one commodity, the tradition notes, that produces more value than it costs.",
        "necessary labor": "The portion of the working day that reproduces the wage; everything beyond it is surplus labor.",
        "surplus value": "The value workers produce beyond the cost of their labor power — the tradition's name for the source of profit."
      },
      "info": {
        "links": [
          {
            "href": "https://plato.stanford.edu/entries/marx/",
            "label": "SEP: Karl Marx"
          }
        ]
      }
    },
    {
      "id": "mystification",
      "name": "Mystification",
      "color": "blue",
      "fact": "Capitalism's social relations, the tradition holds, necessarily appear upside down: relations between people present themselves as relations between things — commodity fetishism; work becomes alienated, forced and unappreciated rather than self-realizing; and the ruling ideas of every age are the ideas of its ruling class, experienced as common sense.",
      "terms": [
        "commodity fetishism",
        "alienation",
        "ruling ideas"
      ],
      "seeds": [
        "alienation",
        "commodity fetishism"
      ],
      "termInfo": {
        "alienation": "The worker's estrangement — from the product, from the act of work, from others, and from human possibility: forced labor that is not self-realization.",
        "commodity fetishism": "The inversion in which relations between people appear as relations between things — market prices hiding the labor and the classes behind them.",
        "ruling ideas": "From The German Ideology: 'the ideas of the ruling class are in every epoch the ruling ideas' — experienced as common sense rather than as one class's outlook."
      },
      "info": {
        "links": [
          {
            "href": "https://plato.stanford.edu/entries/alienation/",
            "label": "SEP: Alienation"
          },
          {
            "href": "wiki:Commodity fetishism"
          }
        ]
      }
    },
    {
      "id": "accumulation",
      "name": "Accumulation and its shadow labor market",
      "color": "amber",
      "fact": "Accumulation is capital's compulsion, not a choice: surplus value is reinvested on an ever larger scale. The system holds a reserve army of labor — unemployment as structure, disciplining wages — and, in Lenin's extension, exports its surplus-seeking expansion as imperialism.",
      "terms": [
        "accumulation",
        "reserve army of labor",
        "imperialism"
      ],
      "seeds": [
        "accumulation",
        "reserve army of labor"
      ],
      "termInfo": {
        "accumulation": "The reinvestment of surplus value on an ever larger scale — growth, in this account, as capital's compulsion rather than a social choice.",
        "imperialism": "Lenin's extension: accumulation exported, as capital seeks outlets abroad and the great powers carve up the world.",
        "reserve army of labor": "The unemployed as a structural requirement: an industrial reserve that disciplines wages and absorbs each boom, however cruel to those inside it."
      },
      "info": {
        "links": [
          {
            "href": "https://en.wikipedia.org/wiki/Reserve_army_of_labour",
            "label": "Reserve army of labour"
          }
        ]
      }
    },
    {
      "id": "crisis",
      "name": "Crisis tendencies",
      "color": "magenta",
      "fact": "Why accumulation keeps breaking down: mechanization raises the constant-capital share, and Marx predicts the rate of profit will tend to fall; meanwhile capital produces more than markets can absorb, and the pile-up devalues — overproduction.",
      "terms": [
        "falling rate of profit",
        "overproduction"
      ],
      "seeds": [
        "falling rate of profit"
      ],
      "termInfo": {
        "falling rate of profit": "Marx's prediction that mechanization raises the constant-capital share, so the rate of profit tends to fall — squeezing accumulation from inside.",
        "overproduction": "Capital producing more than markets can absorb — the glut that turns into devaluation and slump."
      },
      "info": {
        "links": [
          {
            "href": "https://plato.stanford.edu/entries/marx/",
            "label": "SEP: Karl Marx"
          }
        ]
      }
    },
    {
      "id": "socialist-answer",
      "name": "The socialist answer",
      "color": "olive",
      "fact": "The answer the tradition proposes: the means of production under social, democratic control. Its institutional spectrum runs from central planning through market socialism and worker self-management; social democracy stays inside capitalism, taming it with welfare states — and draws left criticism for exactly that.",
      "terms": [
        "socialism",
        "means of production",
        "central planning",
        "social democracy"
      ],
      "seeds": [
        "socialism",
        "means of production"
      ],
      "termInfo": {
        "central planning": "The top-down, hierarchical model of allocating resources without markets — socialism's best-known and most contested institutional form.",
        "means of production": "The factories, land, machinery, and infrastructure production requires — who controls them is, for the tradition, the fundamental social question.",
        "social democracy": "The strategy of taming capitalism from inside — welfare states and regulation while keeping private ownership — admired for its gains, criticized from the left for leaving the wage relation intact.",
        "socialism": "The proposal that the means of production pass under social, democratic control — production run by those who do the work rather than by owners of capital. Modern heirs keep it alive in empirical terms too: Piketty's 'participatory socialism' — co-managed firms, steeply progressive wealth taxation, temporary property — updates the proposal with twenty-first-century data."
      },
      "info": {
        "links": [
          {
            "href": "https://plato.stanford.edu/entries/socialism/",
            "label": "SEP: Socialism"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-the-commodity",
      "term": "the commodity",
      "clusters": [
        0,
        1
      ],
      "fact": "The commodity is the cell-form of the whole critique. At the core, labor power itself becomes a commodity — the worker's own capacity sold by the hour. And once everything is produced as commodities, the social relations behind them necessarily appear as relations between things: fetishism is not an illusion layered on production but its necessary appearance.",
      "info": "The cell-form: the same commodity form that delivers the surplus also produces the mist.",
      "relationKind": "foundation",
      "idealTerms": [
        "labor power",
        "commodity fetishism"
      ]
    },
    {
      "id": "bridge-capital",
      "term": "capital",
      "clusters": [
        0,
        2
      ],
      "fact": "Capital is surplus value in motion: it originates in the surplus extracted at the core and exists only by expanding. Accumulation is therefore capital's own compulsion — exploitation repeated on an ever larger scale, and dressed up as economic growth.",
      "info": "The substance of the system: value that must expand or cease to be capital.",
      "relationKind": "dynamic",
      "idealTerms": [
        "surplus value",
        "accumulation"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "bridge-crisis",
      "term": "crisis",
      "clusters": [
        2,
        3
      ],
      "fact": "Crises are accumulation's interruptions: capital piled past profitable outlets devalues in overproduction, the falling rate of profit erodes the incentive to invest, and each breakdown throws workers back into the reserve army that the system's discipline requires.",
      "info": "Where expansion reverses — and the discipline tightens.",
      "relationKind": "dynamic",
      "idealTerms": [
        "reserve army of labor",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    },
    {
      "id": "bridge-class-struggle",
      "term": "class struggle",
      "clusters": [
        0,
        4
      ],
      "fact": "The exploitation relation is also a live conflict, and class struggle is the tradition's motor of history: the surplus extracted at the core is fought over, and socialism — production taken into the hands of those who do it — is the fight's proposed resolution, not a design imposed from outside.",
      "info": "The conflict the extraction provokes, and the resolution the tradition draws from it.",
      "relationKind": "dynamic",
      "idealTerms": [
        "exploitation",
        "socialism"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 4
      }
    }
  ],
  "lenses": [
    {
      "id": "what-the-wage-hides",
      "prompt": "The wage contract looks like fair payment for a full day's work. On Marx's reading, which of these does that appearance conceal?",
      "explanation": "The wage appears to pay for the whole day; the account says it covers only necessary labor, the part reproducing the wage. What it conceals is the surplus produced beyond that point — surplus value — and the relation of exploitation that appropriates it. Labor power is the excluded case: the thing being sold and priced, visible on the surface of the bargain rather than hidden behind it.",
      "targets": [
        "necessary labor",
        "surplus value",
        "exploitation"
      ],
      "reasons": {
        "exploitation": "The relation itself: one class appropriating another's unpaid labor — normal, not fraudulent, and hidden in plain sight.",
        "necessary labor": "What the wage actually covers — only the part of the day that reproduces the worker's own cost.",
        "surplus value": "The value produced beyond the wage, which the transaction makes look like the employer's own return."
      }
    },
    {
      "id": "how-it-disappears",
      "prompt": "Exploitation sits at the system's core, yet most people do not see it. Which of these does the tradition give as reasons it is not obvious?",
      "explanation": "Two of the tradition's answers explain the invisibility. Commodity fetishism turns relations between people into relations between things, so the wage relation shows up as prices and market movements; ruling ideas make the arrangement feel like common sense rather than one class's advantage. Alienation is the excluded case for a principled reason: it is the estrangement workers do feel — the symptom, not the mechanism of hiding.",
      "targets": [
        "commodity fetishism",
        "ruling ideas"
      ],
      "reasons": {
        "commodity fetishism": "Relations between people appear as relations between things — the exploitation hides inside the price tag.",
        "ruling ideas": "The ruling class's outlook is experienced as common sense, so the arrangement feels natural."
      }
    },
    {
      "id": "built-into-accumulation",
      "prompt": "In the Marxian account, which of these are built into accumulation — structures the system produces, not accidents that befall it?",
      "explanation": "All three, on this account, are built in. The reserve army of labor is unemployment as structure — the discipline that keeps wages in place; imperialism is accumulation exported once home markets pinch; and crises are accumulation's own interruptions, not accidents from outside. Accumulation itself is the process these belong to rather than one of its features.",
      "targets": [
        "reserve army of labor",
        "imperialism",
        "crisis"
      ],
      "reasons": {
        "crisis": "The breakdown the board calls accumulation's own interruption — overproduction and devaluation from the inside.",
        "imperialism": "Surplus-seeking exported abroad once home markets pinch — Lenin's extension of the compulsion.",
        "reserve army of labor": "Unemployment as structure, holding wages down and absorbing each boom."
      }
    },
    {
      "id": "why-it-breaks",
      "prompt": "Marx predicts that mechanization, adopted by each capitalist to boost profits, squeezes profits instead. Which of these names that tendency?",
      "explanation": "The falling rate of profit is the prediction that mechanization — each capitalist's rational response to competition — raises constant capital's share and drags the profit rate down, squeezing accumulation from inside. Overproduction is the other breakdown mechanism, market-side rather than machine-side: too much product for too little purchasing power, ending in glut and devaluation.",
      "targets": [
        "falling rate of profit"
      ],
      "reasons": {
        "falling rate of profit": "Rising constant-capital share drags the rate of profit down — accumulation undermined by its own tool."
      }
    },
    {
      "id": "one-continuous-story",
      "prompt": "The tradition tells one continuous story from the factory floor to a different society. Which of these are points on that arc?",
      "explanation": "The tradition's arc runs through three points: exploitation — the relation the wage hides; class struggle — that relation lived as conflict, the motor of history; and socialism — production taken into the hands of those who do it, the fight's proposed resolution. Surplus value is excluded as the quantity extracted, not a point on the political arc; central planning is one institutional form the resolution might take, not the arc itself.",
      "targets": [
        "exploitation",
        "class struggle",
        "socialism"
      ],
      "reasons": {
        "class struggle": "The relation lived as conflict — the motor that carries the story.",
        "exploitation": "Where the story starts: the relation hidden in the wage.",
        "socialism": "Where it aims: production under social, democratic control."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "measuring-the-economy",
        "reason": "The orthodox build of the numbers this board reads against the grain — GDP, unemployment, the price indexes."
      },
      {
        "id": "money-and-central-banking",
        "reason": "The orthodoxy on money and the Fed that this board's account of capital and accumulation answers."
      },
      {
        "id": "business-cycles-and-stabilization",
        "reason": "Where the orthodox AD/AS story lives; this board explains the same breakdowns as the system's own contradictions."
      },
      {
        "id": "drivers-of-economic-growth",
        "reason": "Growth as accumulation's compulsion, read against the growth board's productivity and convergence story."
      },
      {
        "id": "models-of-the-divided-mind",
        "reason": "Its Capitalist Ideology & Commodity Fantasy cluster names the promise; this board names the mechanism — fetishism — and the extraction underneath."
      },
      {
        "id": "the-manufactured-desire",
        "reason": "The later critical-theory development — Frankfurt School, Situationism — of the mystification this board grounds in value and exploitation."
      },
      {
        "id": "requiem-for-the-american-dream",
        "reason": "The companion counterpoint from a different tradition: Chomsky's institutional story of concentration beside the Marxian account of exploitation."
      },
      {
        "id": "the-critics-of-capitalism",
        "reason": "Where the tradition went next: Sweezy, Baran, and the Monthly Review school as this critique's monopoly-capitalism heirs."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "The boards on this shelf measure an economy: its output, its money, its cycles, its growth. This board is the counterpoint that reads the same numbers against the grain. The Marxian tradition does not dispute that the orthodox boards count correctly — it disputes what the counting leaves out. Where a textbook sees wages, it sees exploitation; where a textbook sees unemployment, it sees a reserve army; where a textbook sees growth, it sees accumulation; where a textbook sees crises, it sees contradictions. This lesson gives that reading in its strongest form.\r\n\r\n## What the wage hides\r\n\r\nAt the system's core, Marx places an exchange that looks perfectly fair. The worker sells **labor power** — the ability to work — as a commodity, at its market price. What the employer buys, the argument goes, is not the worker's pay but a capacity to produce, and that capacity produces more value than it costs. **Necessary labor** is the part of the day that reproduces the wage; the rest produces **surplus value**, appropriated by the employer. That appropriation is **exploitation** — not fraud, in this account, but the normal operation of a wage relation in which one class owns the means of production and the other owns only its capacity to work.\r\n\r\n## How the system disappears\r\n\r\nIf exploitation sits at the core, why is it not obvious? The tradition's answer is that commodity production systematically mispresents itself. **Commodity fetishism** is the inversion in which relations between people — who works for whom, who takes the surplus — appear as relations between things: prices, costs, market movements. **Alienation** names the worker's estrangement from the product, the work, other people, and human possibility. And **ruling ideas** — the ideas of the ruling class are, in every epoch, the ruling ideas — ensure the arrangement is experienced as common sense rather than as one class's advantage.\r\n\r\n## Growth as compulsion\r\n\r\nWhat the orthodox boards call growth, this account calls **accumulation**: surplus value reinvested on an ever larger scale, because capital that does not expand ceases to be capital. Accumulation holds a **reserve army of labor** — unemployment as a structural requirement that disciplines wages — and, in Lenin's extension, exports its surplus-seeking as **imperialism**.\r\n\r\n## Breakdown\r\n\r\nAccumulation also undermines itself. Mechanization raises the share of constant capital, and Marx predicts the **falling rate of profit** will squeeze the system from inside; meanwhile capital produces more than markets can absorb, and **overproduction** turns into devaluation and slump. Crises, in this reading, are not accidents befalling the system but expressions of it.\r\n\r\n## The resolution\r\n\r\nThe tradition does not end at critique. **Socialism** is its proposed resolution: the **means of production** transferred to social, democratic control — run by those who do the work rather than by owners of capital. Its institutional spectrum runs from **central planning** through market socialism and worker self-management. **Social democracy** takes a different road, taming capitalism from inside with welfare states and regulation — admired for its gains, criticized from the left for leaving the wage relation intact.\r\n\r\nThe through-lines: **the commodity** is the cell-form of the whole critique — the same form that delivers the surplus produces the mist. **Capital** is surplus value in motion, the compulsion that turns extraction into expansion. And **class struggle** is the tradition's motor of history — the claim that the extraction is also a conflict, and that socialism is what the conflict is *for*."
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
      "puzzleId": "the-marxian-critique",
      "puzzleRevision": "fnv1a32:2a195bd1",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:labor power": {
          "x": 450.22,
          "y": 104.44,
          "pinned": false
        },
        "term:surplus value": {
          "x": 547.94,
          "y": 180.11,
          "pinned": false
        },
        "term:exploitation": {
          "x": 558.8,
          "y": 306.38,
          "pinned": false
        },
        "term:necessary labor": {
          "x": 565.75,
          "y": 45.07,
          "pinned": false
        },
        "term:commodity fetishism": {
          "x": 192.72,
          "y": 190.11,
          "pinned": false
        },
        "term:alienation": {
          "x": 53.5,
          "y": 187.4,
          "pinned": false
        },
        "term:ruling ideas": {
          "x": 94.19,
          "y": 297.38,
          "pinned": false
        },
        "term:accumulation": {
          "x": 665.62,
          "y": 132.99,
          "pinned": false
        },
        "term:reserve army of labor": {
          "x": 778.6,
          "y": 234.59,
          "pinned": false
        },
        "term:imperialism": {
          "x": 776.44,
          "y": 85.81,
          "pinned": false
        },
        "term:falling rate of profit": {
          "x": 784.87,
          "y": 417.93,
          "pinned": false
        },
        "term:overproduction": {
          "x": 666.65,
          "y": 527.8,
          "pinned": false
        },
        "term:socialism": {
          "x": 348.04,
          "y": 338.16,
          "pinned": false
        },
        "term:means of production": {
          "x": 318.13,
          "y": 471.05,
          "pinned": false
        },
        "term:central planning": {
          "x": 459.12,
          "y": 399.2,
          "pinned": false
        },
        "term:social democracy": {
          "x": 221.52,
          "y": 345.71,
          "pinned": false
        },
        "term:the commodity": {
          "x": 337.15,
          "y": 154.32,
          "pinned": false
        },
        "term:capital": {
          "x": 642.46,
          "y": 238.32,
          "pinned": false
        },
        "term:crisis": {
          "x": 880.13,
          "y": 320.58,
          "pinned": false
        },
        "term:class struggle": {
          "x": 438.16,
          "y": 258.24,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3031.51,
        "score": 3031.51086853006
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-22T01:35:02.202Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-marxian-critique",
      "puzzleRevision": "fnv1a32:2a195bd1",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 696.91,
          "y": 501.17,
          "pinned": false
        },
        "cluster:1": {
          "x": 545.12,
          "y": 139.87,
          "pinned": false
        },
        "cluster:2": {
          "x": 248.17,
          "y": 477.31,
          "pinned": false
        },
        "cluster:3": {
          "x": 154.36,
          "y": 254.02,
          "pinned": false
        },
        "cluster:4": {
          "x": 880.44,
          "y": 292.63,
          "pinned": false
        }
      },
      "bridges": {
        "term:the commodity": {
          "x": 673.02,
          "y": 320.52,
          "pinned": false
        },
        "term:capital": {
          "x": 473.44,
          "y": 472.27,
          "pinned": false
        },
        "term:crisis": {
          "x": 105.18,
          "y": 405.46,
          "pinned": false
        },
        "term:class struggle": {
          "x": 914.32,
          "y": 448.94,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "labor power",
          "surplus value",
          "exploitation",
          "necessary labor"
        ],
        "cluster:1": [
          "commodity fetishism",
          "alienation",
          "ruling ideas"
        ],
        "cluster:2": [
          "accumulation",
          "reserve army of labor",
          "imperialism"
        ],
        "cluster:3": [
          "falling rate of profit",
          "overproduction"
        ],
        "cluster:4": [
          "socialism",
          "means of production",
          "central planning",
          "social democracy"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "labor power",
          "necessary labor",
          "surplus value",
          "exploitation"
        ],
        "cluster:1": [
          "alienation",
          "commodity fetishism",
          "ruling ideas"
        ],
        "cluster:2": [
          "imperialism",
          "reserve army of labor",
          "accumulation"
        ],
        "cluster:3": [
          "falling rate of profit",
          "overproduction"
        ],
        "cluster:4": [
          "social democracy",
          "means of production",
          "central planning",
          "socialism"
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
        "totalLength": 1062.170693674321
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-22T01:35:02.705Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-marxian-critique",
      "puzzleRevision": "fnv1a32:2a195bd1",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:labor power": {
          "x": 476.37,
          "y": 107.79
        },
        "term:surplus value": {
          "x": 699.99,
          "y": 125.88
        },
        "term:exploitation": {
          "x": 527.72,
          "y": 193.58
        },
        "term:necessary labor": {
          "x": 397.31,
          "y": 29.01
        },
        "term:commodity fetishism": {
          "x": 264.4,
          "y": 102.99
        },
        "term:alienation": {
          "x": 105.38,
          "y": 286.18
        },
        "term:ruling ideas": {
          "x": 132.49,
          "y": 173.67
        },
        "term:accumulation": {
          "x": 529.16,
          "y": 382.33
        },
        "term:reserve army of labor": {
          "x": 837.84,
          "y": 459.99
        },
        "term:imperialism": {
          "x": 848.25,
          "y": 619.98
        },
        "term:falling rate of profit": {
          "x": 894.72,
          "y": 170.7
        },
        "term:overproduction": {
          "x": 778.15,
          "y": 231.43
        },
        "term:socialism": {
          "x": 452.57,
          "y": 472.27
        },
        "term:means of production": {
          "x": 383.57,
          "y": 575.9
        },
        "term:central planning": {
          "x": 218.28,
          "y": 613.97
        },
        "term:social democracy": {
          "x": 125.9,
          "y": 532.72
        },
        "term:the commodity": {
          "x": 367.73,
          "y": 216.33
        },
        "term:capital": {
          "x": 601.38,
          "y": 296.92
        },
        "term:crisis": {
          "x": 685.18,
          "y": 356.66
        },
        "term:class struggle": {
          "x": 398.28,
          "y": 353.69
        },
        "cluster:0": {
          "x": 612.75,
          "y": 44.04
        },
        "cluster:1": {
          "x": 262.29,
          "y": 291.01
        },
        "cluster:2": {
          "x": 692.1,
          "y": 537.78
        },
        "cluster:3": {
          "x": 876.69,
          "y": 323.29
        },
        "cluster:4": {
          "x": 273.23,
          "y": 460.45
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-10-23T12:53:09.328Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-10-22T01:10:31.082Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
