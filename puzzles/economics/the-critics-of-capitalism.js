// Generated from content/puzzles/the-critics-of-capitalism.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-critics-of-capitalism",
  "title": "The Critics of Capitalism — Six Doubts About the Self-Regulating Market",
  "category": "economics",
  "subcategories": {
    "economics": "macroeconomics"
  },
  "info": {
    "text": "Six economists who doubted the self-regulating market — Keynes on demand failure, Veblen on status consumption, Sweezy on monopoly stagnation, Polanyi on fictitious commodities, Minsky on financial fragility, Prebisch on center and periphery — and the lineages that connect their critiques.",
    "citations": [
      {
        "title": "The General Theory of Employment, Interest and Money",
        "author": "John Maynard Keynes",
        "publisher": "Macmillan",
        "year": "1936",
        "url": "https://en.wikipedia.org/wiki/The_General_Theory_of_Employment,_Interest_and_Money"
      },
      {
        "title": "The Theory of the Leisure Class",
        "author": "Thorstein Veblen",
        "publisher": "Macmillan",
        "year": "1899",
        "url": "https://en.wikipedia.org/wiki/The_Theory_of_the_Leisure_Class"
      },
      {
        "title": "Monopoly Capital: An Essay on the American Economic and Social Order",
        "author": "Paul A. Baran and Paul M. Sweezy",
        "publisher": "Monthly Review Press",
        "year": "1966",
        "url": "https://en.wikipedia.org/wiki/Monopoly_Capital"
      },
      {
        "title": "The Great Transformation: The Political and Economic Origins of Our Time",
        "author": "Karl Polanyi",
        "publisher": "Farrar & Rinehart",
        "year": "1944",
        "url": "https://en.wikipedia.org/wiki/The_Great_Transformation_(book)"
      },
      {
        "title": "Stabilizing an Unstable Economy / the financial instability hypothesis",
        "author": "Hyman P. Minsky",
        "publisher": "McGraw-Hill",
        "year": "1986",
        "url": "https://en.wikipedia.org/wiki/Hyman_Minsky"
      },
      {
        "title": "Prebisch–Singer hypothesis (Raúl Prebisch and Hans Singer)",
        "url": "https://en.wikipedia.org/wiki/Prebisch%E2%80%93Singer_hypothesis"
      }
    ]
  },
  "clusters": [
    {
      "id": "keynes",
      "name": "Keynes — the market that won't self-correct",
      "color": "teal",
      "fact": "The Great Depression convinced Keynes that free markets do not reliably self-correct. In The General Theory (1936) he argued that investment, driven by animal spirits rather than calculation, can settle the economy far below full employment, and that a broken-confidence economy can fall into a liquidity trap no interest rate can pull it out of. Government spending must make up the difference.",
      "terms": [
        "animal spirits",
        "liquidity trap",
        "underemployment equilibrium"
      ],
      "seeds": [
        "liquidity trap",
        "animal spirits"
      ],
      "termInfo": {
        "animal spirits": "Keynes's name for the instincts and emotions — confidence, fear, the urge to act — that drive investment where calculation reaches its limit; when they sour, sound projects go unfunded.",
        "liquidity trap": "Keynes's diagnosis of the 1930s: interest rates so low and confidence so broken that extra money cannot revive investment — monetary policy loses its grip.",
        "underemployment equilibrium": "Keynes's core claim: a market economy can settle stably far below full employment, with no automatic force pulling it back — the self-correcting market, denied."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Liquidity trap"
          },
          {
            "href": "wiki:John Maynard Keynes"
          }
        ]
      }
    },
    {
      "id": "veblen",
      "name": "Veblen — consumption as display",
      "color": "blue",
      "fact": "Veblen's Theory of the Leisure Class (1899) read the new rich through Darwinian eyes: a leisure class competes in pecuniary emulation, each stratum imitating the one above, and conspicuous consumption — display spending that wastes money precisely because its cost is the signal — replaces real needs as the engine of demand.",
      "terms": [
        "conspicuous consumption",
        "the leisure class",
        "pecuniary emulation"
      ],
      "seeds": [
        "conspicuous consumption",
        "the leisure class"
      ],
      "termInfo": {
        "conspicuous consumption": "Veblen's coinage: spending whose purpose is to display status — wasteful by design, since its signal depends on its cost.",
        "pecuniary emulation": "The imitation of the rich that spreads display spending down the hierarchy: each stratum copies the one above it, so status waste compounds through society.",
        "the leisure class": "The privileged stratum whose defining work is exemption from work — Veblen's subject: how the wealthy convert money into honor."
      },
      "info": {
        "links": [
          {
            "href": "wiki:The Theory of the Leisure Class"
          }
        ]
      }
    },
    {
      "id": "sweezy",
      "name": "Sweezy — monopoly and stagnation",
      "color": "amber",
      "fact": "Sweezy, founder of Monthly Review and co-author of Monopoly Capital (1966), argued that competitive capitalism had hardened into giant monopolies whose price-setting generates a swelling economic surplus the system struggles to absorb — monopoly capitalism tends toward stagnation, propped up by militarism and by the sales effort, advertising's manufacture of the wants that need it.",
      "terms": [
        "monopoly capitalism",
        "the economic surplus",
        "the sales effort"
      ],
      "seeds": [
        "monopoly capitalism",
        "the economic surplus"
      ],
      "termInfo": {
        "monopoly capitalism": "The Sweezy–Baran account of modern capitalism: giant firms with price-setting power replace competition, and the surplus they generate grows faster than profitable outlets for it.",
        "the economic surplus": "What a society produces over what it costs to keep it going — in Monopoly Capital, a swelling pile that militarism, advertising, and waste must absorb lest the system stagnate.",
        "the sales effort": "Monopoly Capital's name for advertising and marketing as an absorption device: selling the surplus — and manufacturing the wants that need it — is part of the system's cost of staying buoyant."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Monopoly Capital"
          }
        ]
      }
    },
    {
      "id": "polanyi",
      "name": "Polanyi — the self-regulating utopia",
      "color": "magenta",
      "fact": "Polanyi's Great Transformation (1944) called the self-regulating market a stark utopia: land, labor, and money are fictitious commodities — not produced for sale — and subjecting society to their pricing provoked a double movement, marketization answered by society's protective reaction in labor law, regulation, and welfare. 'Laissez-faire was planned,' he answered: the state built the market and keeps rebuilding it.",
      "terms": [
        "fictitious commodities",
        "the double movement",
        "the self-regulating market"
      ],
      "seeds": [
        "fictitious commodities",
        "the double movement"
      ],
      "termInfo": {
        "fictitious commodities": "Polanyi's term for labor, land, and money: not produced for sale, so subjecting them to the market's pricing dislocates the very society they compose.",
        "the double movement": "The dialectic of marketization and protection: as the market expands, society moves to defend itself — labor laws, welfare, regulation — in Polanyi's account of the nineteenth century's convulsions.",
        "the self-regulating market": "The utopia Polanyi attacked: the belief that prices and wages, left alone, order society. 'Laissez-faire was planned,' he answered — the state built the market and keeps rebuilding it."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Double movement"
          },
          {
            "href": "wiki:Karl Polanyi"
          }
        ]
      }
    },
    {
      "id": "minsky",
      "name": "Minsky — stability is destabilizing",
      "color": "olive",
      "fact": "Minsky's financial instability hypothesis holds that stability itself breeds fragility: calm times drift financing from hedge (income covers interest and principal) through speculative (only the interest; the principal rolls over) to Ponzi (only rising asset prices pay) — until the crash the calm made inevitable. Ignored for decades, the hypothesis became famous in 2008.",
      "terms": [
        "financial instability hypothesis",
        "hedge finance",
        "speculative finance",
        "Ponzi finance"
      ],
      "seeds": [
        "financial instability hypothesis",
        "Ponzi finance"
      ],
      "termInfo": {
        "financial instability hypothesis": "Minsky's claim that stability is destabilizing: prosperity breeds the confidence that loads the financial system with ever more fragile debt, until crisis-prone fragility is the norm. Ignored for decades, famous after 2008.",
        "hedge finance": "The safe regime: cash flow covers both interest and principal — the borrower who can pay.",
        "speculative finance": "The middle regime: cash flow covers interest only; the principal must be rolled over on the borrower's faith in tomorrow.",
        "Ponzi finance": "The terminal regime: neither interest nor principal payable from income — solvency rests entirely on rising asset prices, and stops the moment they do."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Hyman Minsky"
          }
        ]
      }
    },
    {
      "id": "prebisch",
      "name": "Prebisch — center and periphery",
      "color": "brown",
      "fact": "Working at ECLA in Santiago, Prebisch found the world economy split into an industrialized center and a primary-exporting periphery locked into asymmetric trade: the Prebisch–Singer thesis holds that the periphery's terms of trade decline over the long run. With others he developed dependency theory — underdevelopment not as a stage nations outgrow but as a position the system assigns.",
      "terms": [
        "dependency theory",
        "center and periphery",
        "the Prebisch–Singer thesis"
      ],
      "seeds": [
        "dependency theory",
        "center and periphery"
      ],
      "termInfo": {
        "center and periphery": "Prebisch's map of the world economy: an industrialized center and a primary-exporting periphery locked into asymmetric trade.",
        "dependency theory": "The school Prebisch co-founded: the global economy is structured so that the center develops by keeping the periphery underdeveloped — poverty as a position, not a stage.",
        "the Prebisch–Singer thesis": "The statistical claim, advanced independently by Prebisch and Singer in 1949: the terms of trade of primary exporters decline over the long run, so commodity-based economies must industrialize or fall behind."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Dependency theory"
          },
          {
            "href": "wiki:Raúl Prebisch"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-the-great-depression",
      "term": "the Great Depression",
      "clusters": [
        0,
        3
      ],
      "fact": "Both books are children of the slump: Keynes's General Theory (1936) explained why a crashed market would not right itself, and Polanyi's Great Transformation (1944) traced how the experiment in self-regulating markets produced the social convulsions and protective reactions that defined the era. The Depression made both critiques impossible to dismiss.",
      "info": "The historical catastrophe both critiques were written against.",
      "relationKind": "foundation",
      "idealTerms": [
        "underemployment equilibrium",
        "the self-regulating market"
      ]
    },
    {
      "id": "bridge-financial-markets",
      "term": "financial markets",
      "clusters": [
        0,
        4
      ],
      "fact": "Minsky worked inside Keynes's account of investment driven by expectation — and located the instability Keynes glimpsed in finance itself: animal spirits fund positions through a drift from hedge to Ponzi structures in which the calm itself guarantees the crash.",
      "info": "The lineage from Keynes's psychology of investment to Minsky's fragile finance.",
      "relationKind": "dynamic",
      "idealTerms": [
        "animal spirits",
        "financial instability hypothesis"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 4
      }
    },
    {
      "id": "bridge-underconsumption",
      "term": "underconsumption",
      "clusters": [
        0,
        2
      ],
      "fact": "Both ground breakdown in demand: Keynes's underemployment equilibrium is the short-run case — spending falls short and the market settles there — while Sweezy's stagnation thesis is the chronic version, in which monopoly capitalism produces more surplus than its markets can ever absorb.",
      "info": "One diagnosis in two timeframes: the slump and the chronic drag.",
      "relationKind": "foundation",
      "idealTerms": [
        "underemployment equilibrium",
        "monopoly capitalism"
      ]
    },
    {
      "id": "bridge-institutional-economics",
      "term": "institutional economics",
      "clusters": [
        1,
        3
      ],
      "fact": "Veblen and Polanyi share the institutionalist premise: the economy is embedded in institutions — status systems, law, the state — and treating the market as a natural, self-regulating thing mistakes a social arrangement for a law of nature.",
      "info": "The shared premise: markets are made, not found.",
      "relationKind": "foundation",
      "idealTerms": [
        "the leisure class",
        "the self-regulating market"
      ]
    },
    {
      "id": "bridge-underdevelopment",
      "term": "underdevelopment",
      "clusters": [
        2,
        5
      ],
      "fact": "At Monthly Review, Paul Baran — Sweezy's co-author — made underdevelopment the center's product; Prebisch's center-and-periphery gave the same claim its statistical form. The periphery is poor, both hold, not because it has not yet joined the system but because of how it joined.",
      "info": "The twin founders of the claim that development and underdevelopment are one process.",
      "relationKind": "foundation",
      "idealTerms": [
        "monopoly capitalism",
        "dependency theory"
      ]
    }
  ],
  "lenses": [
    {
      "id": "why-recovery-stalls",
      "prompt": "In the General Theory, which of these are the mechanisms that keep a depressed economy depressed?",
      "explanation": "Two mechanisms keep the depression depressed. Animal spirits sour, and investment that calculation alone would permit never happens; the liquidity trap means even free money cannot revive it, because fear hoards whatever is lent. Underemployment equilibrium is the excluded case: it is the settled state these mechanisms produce, not a mechanism itself.",
      "targets": [
        "animal spirits",
        "liquidity trap"
      ],
      "reasons": {
        "animal spirits": "Investment runs on confidence and the urge to act — when they sour, sound projects go unfunded.",
        "liquidity trap": "Rates so low and confidence so broken that extra money is hoarded rather than invested."
      }
    },
    {
      "id": "the-yacht-test",
      "prompt": "A billionaire buys a yacht far larger than any use could justify. Which of Veblen's concepts explain the purchase?",
      "explanation": "Two of Veblen's concepts explain the yacht. Conspicuous consumption is the display itself — waste whose cost is the message; pecuniary emulation is the imitative engine underneath, each stratum copying the spending of the one above. The leisure class is excluded because it names the people doing the displaying, not the process that makes display rational for them.",
      "targets": [
        "conspicuous consumption",
        "pecuniary emulation"
      ],
      "reasons": {
        "conspicuous consumption": "Spending whose point is the display — waste as the signal of status.",
        "pecuniary emulation": "The imitative engine: each stratum copies the display of the one above it."
      }
    },
    {
      "id": "the-subprime-borrower",
      "prompt": "Which critic's regime names the subprime borrower who could pay neither interest nor principal — only refinancing against a rising house price?",
      "explanation": "The subprime borrower with a teaser-rate mortgage could pay neither the interest nor the principal — the loan lived on the house price rising, which is Ponzi finance exactly. Hedge finance is the excluded safe regime, and speculative finance the middle one; the whole drift from the first to the last is what Minsky's hypothesis says stability itself produces.",
      "targets": [
        "Ponzi finance"
      ],
      "reasons": {
        "Ponzi finance": "Solvency resting entirely on rising asset prices — neither interest nor principal payable from income."
      }
    },
    {
      "id": "why-the-market-cannot-run-alone",
      "prompt": "Which of these does Polanyi use to argue that the market cannot run society alone?",
      "explanation": "Polanyi's case rests on both concepts. Fictitious commodities — labor, land, and money — cannot be produced for sale, so market pricing dislocates the society composed of them; the double movement is society's protective answer, from labor law to welfare. The self-regulating market is excluded because it is the utopia under attack, not the evidence against it.",
      "targets": [
        "fictitious commodities",
        "the double movement"
      ],
      "reasons": {
        "fictitious commodities": "Labor, land, and money are not produced for sale — pricing them by the market dislocates society.",
        "the double movement": "Marketization provokes society's protective reaction — the proof that self-regulation fails politically."
      }
    },
    {
      "id": "the-coffee-exporters-decade",
      "prompt": "A coffee-exporting country finds its export earnings buying less machinery every decade. Which of these name its structural position?",
      "explanation": "Two structural facts place the country. Center and periphery is the map — an industrialized core trading asymmetrically with a primary-exporting rim — and the Prebisch–Singer thesis is the trend line: the periphery's terms of trade declining over the long run, so each decade's coffee buys less machinery. Dependency theory is excluded as the school that drew the conclusion, not the structural position itself.",
      "targets": [
        "center and periphery",
        "the Prebisch–Singer thesis"
      ],
      "reasons": {
        "center and periphery": "The primary-exporting rim of a world economy structured around an industrialized core.",
        "the Prebisch–Singer thesis": "The declining terms of trade of primary exporters — each decade's coffee buys less machinery."
      }
    },
    {
      "id": "one-failure-two-timeframes",
      "prompt": "Keynes and Sweezy diagnosed the same failure in two timeframes — the slump and the chronic drag. Which of these belong to that demand-failure story?",
      "explanation": "The underconsumption story has one logic in two timeframes. Keynes's underemployment equilibrium is the short-run case — spending falls short and the economy settles there; Sweezy's monopoly capitalism is the chronic case — a surplus too large for its markets, absorbed by waste and salesmanship. The economic surplus is what fails to be absorbed, and underconsumption is the tradition's name for the failure. Animal spirits are excluded as the cyclical psychology of investment, not the structural arithmetic of absorption.",
      "targets": [
        "underemployment equilibrium",
        "monopoly capitalism",
        "the economic surplus",
        "underconsumption"
      ],
      "reasons": {
        "monopoly capitalism": "The chronic case: price-setting monopolies producing more surplus than their markets can absorb.",
        "the economic surplus": "What the system produces over its costs — the pile that fails to be absorbed.",
        "underconsumption": "The tradition's name for the failure itself: demand chronically short of what is produced.",
        "underemployment equilibrium": "The short-run face: a depressed economy settled stably below full employment."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "business-cycles-and-stabilization",
        "reason": "The orthodox stabilization framework built on the Keynesian foundation this board's first critic laid."
      },
      {
        "id": "money-and-central-banking",
        "reason": "The banking system Minsky's fragility hypothesis is about — measured and steered here."
      },
      {
        "id": "the-marxian-critique",
        "reason": "The structural critique Sweezy and Baran carried into the monopoly-capitalism era."
      },
      {
        "id": "drivers-of-economic-growth",
        "reason": "The growth and convergence story Prebisch's center-periphery critique answers."
      },
      {
        "id": "requiem-for-the-american-dream",
        "reason": "Chomsky's institutional version of the critique Veblen's status consumption started."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Mainstream economics asks how the economy works; its sharpest critics ask a different question — who it works for, and what it cannot stop doing to the people inside it. This board gathers six of them. They wrote a century apart, from different countries and different politics, and they do not agree with each other. What they share is the conviction, each demonstrated in their own terms, that the market does not govern itself.\r\n\r\n## Keynes — the market that won't self-correct\r\n\r\nThe Great Depression broke Keynes's faith in automatic recovery. In The General Theory (1936) he argued that investment depends on **animal spirits** — confidence, fear, the urge to act — and that a spooked economy can settle into **underemployment equilibrium**: a stable state of mass joblessness with no automatic force pulling it out. Worse, cutting interest rates may not help: in a **liquidity trap**, no rate revives investment that fear has killed. The orthodox remedy — wait, and save — is precisely the wrong medicine.\r\n\r\n## Veblen — consumption as display\r\n\r\nA generation earlier, Veblen had already punctured the consumer. The Theory of the Leisure Class (1899) described a **leisure class** whose honor runs on **pecuniary emulation**: each stratum imitates the spending of the one above it, and **conspicuous consumption** — waste as a signal of status — replaces need as the engine of demand. Every criticism of advertising, status goods, and identity-through-purchase since Veblen stands on this ground.\r\n\r\n## Sweezy — monopoly and stagnation\r\n\r\nThe Monthly Review school carried the Marxian tradition into the age of the giant corporation. Sweezy and Baran's Monopoly Capital (1966) argued that competition had hardened into **monopoly capitalism**, whose price-setting generates a swelling **economic surplus** the system cannot absorb. What absorbs it — militarism, waste, and the **sales effort** of advertising — is a symptom, and beneath it lies the **stagnation** the school predicted would be monopoly capitalism's chronic condition.\r\n\r\n## Polanyi — the self-regulating utopia\r\n\r\nThe economic historian Karl Polanyi attacked the foundation rather than the failures. In The Great Transformation (1944) he argued that land, labor, and money are **fictitious commodities** — not produced for sale, so pricing them by the market dislocates the society they compose. The **self-regulating market** is a utopia, and a planned one: 'laissez-faire was planned.' Its expansion always provokes a **double movement** — society's protective reaction in labor law, regulation, and welfare.\r\n\r\n## Minsky — stability is destabilizing\r\n\r\nThe financial economist Hyman Minsky put the fragility inside the boom. His **financial instability hypothesis** traces a drift through three regimes: **hedge finance**, where income covers interest and principal; **speculative finance**, where only the interest is covered and the principal rolls over on faith; and **Ponzi finance**, where only rising asset prices pay. Stability is destabilizing — the calm is what loads the system for the crash, as 2008 proved on schedule.\r\n\r\n## Prebisch — center and periphery\r\n\r\nAnd the view from the global south. Working at ECLA in Santiago, the Argentine economist Raúl Prebisch found the world economy structured as **center and periphery**, with the statistical pattern Singer and he identified in 1949 — **the Prebisch–Singer thesis** — showing the periphery's terms of trade declining over the long run. **Dependency theory** drew the conclusion: underdevelopment is not a stage nations outgrow but a position the system assigns.\r\n\r\nThe lineages matter as much as the claims. The **Great Depression** produced both Keynes and Polanyi, the two great doubters of self-correction. **Financial markets** carry Keynes's psychology into Minsky's fragility. **Underconsumption** is one diagnosis in Keynes's short-run and Sweezy's chronic form. **Institutional economics** is the shared premise of Veblen and Polanyi — markets are made, not found. And **underdevelopment** joins the Monthly Review school to Prebisch: development and underdevelopment, they insisted, are one process."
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
      "puzzleId": "the-critics-of-capitalism",
      "puzzleRevision": "fnv1a32:b8b75c22",
      "board": {
        "width": 1200,
        "height": 780
      },
      "nodes": {
        "term:animal spirits": {
          "x": 702.78,
          "y": 23.41,
          "pinned": false
        },
        "term:liquidity trap": {
          "x": 812.72,
          "y": 103.81,
          "pinned": false
        },
        "term:underemployment equilibrium": {
          "x": 661.21,
          "y": 195.61,
          "pinned": false
        },
        "term:conspicuous consumption": {
          "x": 992.8,
          "y": 370.45,
          "pinned": false
        },
        "term:the leisure class": {
          "x": 1124.45,
          "y": 483.94,
          "pinned": false
        },
        "term:pecuniary emulation": {
          "x": 1002.88,
          "y": 190.44,
          "pinned": false
        },
        "term:monopoly capitalism": {
          "x": 635.04,
          "y": 530.6,
          "pinned": false
        },
        "term:the economic surplus": {
          "x": 627.81,
          "y": 701.31,
          "pinned": false
        },
        "term:the sales effort": {
          "x": 496.63,
          "y": 607.31,
          "pinned": false
        },
        "term:fictitious commodities": {
          "x": 799.93,
          "y": 647.6,
          "pinned": false
        },
        "term:the double movement": {
          "x": 948.21,
          "y": 744.52,
          "pinned": false
        },
        "term:the self-regulating market": {
          "x": 806.11,
          "y": 448.51,
          "pinned": false
        },
        "term:financial instability hypothesis": {
          "x": 424.13,
          "y": 191.76,
          "pinned": false
        },
        "term:hedge finance": {
          "x": 259.05,
          "y": 285.31,
          "pinned": false
        },
        "term:speculative finance": {
          "x": 301.54,
          "y": 23,
          "pinned": false
        },
        "term:Ponzi finance": {
          "x": 237.51,
          "y": 157.23,
          "pinned": false
        },
        "term:dependency theory": {
          "x": 361.62,
          "y": 384.21,
          "pinned": false
        },
        "term:center and periphery": {
          "x": 346.5,
          "y": 548.07,
          "pinned": false
        },
        "term:the Prebisch–Singer thesis": {
          "x": 186.68,
          "y": 440.06,
          "pinned": false
        },
        "term:the Great Depression": {
          "x": 846.43,
          "y": 259.87,
          "pinned": false
        },
        "term:financial markets": {
          "x": 558.09,
          "y": 40.1,
          "pinned": false
        },
        "term:underconsumption": {
          "x": 616.24,
          "y": 373.47,
          "pinned": false
        },
        "term:institutional economics": {
          "x": 971.08,
          "y": 565.68,
          "pinned": false
        },
        "term:underdevelopment": {
          "x": 494.15,
          "y": 458.53,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 5086.58,
        "score": 5086.58043292245
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-22T01:23:27.646Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-critics-of-capitalism",
      "puzzleRevision": "fnv1a32:b8b75c22",
      "board": {
        "width": 1200,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 400.87,
          "y": 181.51,
          "pinned": false
        },
        "cluster:1": {
          "x": 870.25,
          "y": 202.33,
          "pinned": false
        },
        "cluster:2": {
          "x": 130.62,
          "y": 377.18,
          "pinned": false
        },
        "cluster:3": {
          "x": 1069.38,
          "y": 418.82,
          "pinned": false
        },
        "cluster:4": {
          "x": 799.13,
          "y": 614.49,
          "pinned": false
        },
        "cluster:5": {
          "x": 329.75,
          "y": 593.67,
          "pinned": false
        }
      },
      "bridges": {
        "term:the Great Depression": {
          "x": 661.59,
          "y": 373.7,
          "pinned": false
        },
        "term:financial markets": {
          "x": 526.46,
          "y": 324.46,
          "pinned": false
        },
        "term:underconsumption": {
          "x": 192.21,
          "y": 205.8,
          "pinned": false
        },
        "term:institutional economics": {
          "x": 844.17,
          "y": 362.62,
          "pinned": false
        },
        "term:underdevelopment": {
          "x": 326.27,
          "y": 445.63,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "animal spirits",
          "liquidity trap",
          "underemployment equilibrium"
        ],
        "cluster:1": [
          "conspicuous consumption",
          "the leisure class",
          "pecuniary emulation"
        ],
        "cluster:2": [
          "monopoly capitalism",
          "the economic surplus",
          "the sales effort"
        ],
        "cluster:3": [
          "fictitious commodities",
          "the double movement",
          "the self-regulating market"
        ],
        "cluster:4": [
          "financial instability hypothesis",
          "hedge finance",
          "speculative finance",
          "Ponzi finance"
        ],
        "cluster:5": [
          "dependency theory",
          "center and periphery",
          "the Prebisch–Singer thesis"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "liquidity trap",
          "underemployment equilibrium",
          "animal spirits"
        ],
        "cluster:1": [
          "pecuniary emulation",
          "conspicuous consumption",
          "the leisure class"
        ],
        "cluster:2": [
          "monopoly capitalism",
          "the economic surplus",
          "the sales effort"
        ],
        "cluster:3": [
          "the double movement",
          "the self-regulating market",
          "fictitious commodities"
        ],
        "cluster:4": [
          "hedge finance",
          "financial instability hypothesis",
          "speculative finance",
          "Ponzi finance"
        ],
        "cluster:5": [
          "dependency theory",
          "the Prebisch–Singer thesis",
          "center and periphery"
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
        "totalLength": 1755.442836693107
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-22T01:23:27.674Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-critics-of-capitalism",
      "puzzleRevision": "fnv1a32:b8b75c22",
      "board": {
        "width": 1200,
        "height": 780
      },
      "nodes": {
        "term:animal spirits": {
          "x": 251.43,
          "y": 293.39
        },
        "term:liquidity trap": {
          "x": 64.1,
          "y": 250.37
        },
        "term:underemployment equilibrium": {
          "x": 411.44,
          "y": 209.47
        },
        "term:conspicuous consumption": {
          "x": 421.95,
          "y": 22
        },
        "term:the leisure class": {
          "x": 973.22,
          "y": 111.56
        },
        "term:pecuniary emulation": {
          "x": 851.34,
          "y": 22
        },
        "term:monopoly capitalism": {
          "x": 755.43,
          "y": 614.12
        },
        "term:the economic surplus": {
          "x": 1117,
          "y": 469.99
        },
        "term:the sales effort": {
          "x": 1129.6,
          "y": 691.93
        },
        "term:fictitious commodities": {
          "x": 1110.7,
          "y": 22
        },
        "term:the double movement": {
          "x": 1120.15,
          "y": 188.97
        },
        "term:the self-regulating market": {
          "x": 720.14,
          "y": 388.61
        },
        "term:financial instability hypothesis": {
          "x": 120.8,
          "y": 424.98
        },
        "term:hedge finance": {
          "x": 276.01,
          "y": 758
        },
        "term:speculative finance": {
          "x": 131.14,
          "y": 746.87
        },
        "term:Ponzi finance": {
          "x": 60.95,
          "y": 612.54
        },
        "term:dependency theory": {
          "x": 841.32,
          "y": 758
        },
        "term:center and periphery": {
          "x": 674.38,
          "y": 758
        },
        "term:the Prebisch–Singer thesis": {
          "x": 478.46,
          "y": 758
        },
        "term:the Great Depression": {
          "x": 608.35,
          "y": 225.29
        },
        "term:financial markets": {
          "x": 372.28,
          "y": 393.29
        },
        "term:underconsumption": {
          "x": 523.33,
          "y": 360.9
        },
        "term:institutional economics": {
          "x": 787.3,
          "y": 174.65
        },
        "term:underdevelopment": {
          "x": 1016.56,
          "y": 758
        },
        "cluster:0": {
          "x": 175.09,
          "y": 73.3
        },
        "cluster:1": {
          "x": 639.81,
          "y": 22
        },
        "cluster:2": {
          "x": 963.62,
          "y": 595.74
        },
        "cluster:3": {
          "x": 960.78,
          "y": 329.55
        },
        "cluster:4": {
          "x": 306.41,
          "y": 599.39
        },
        "cluster:5": {
          "x": 562.84,
          "y": 557.07
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-22T01:23:27.699Z"
    }
  },
  "board": {
    "sizeFactor": 1.25,
    "source": "author",
    "savedAt": "2026-10-23T10:14:43.185Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
