// Generated from content/puzzles/business-cycles-and-stabilization.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "business-cycles-and-stabilization",
  "title": "Business Cycles and Stabilization — Why Economies Swing and How Policy Responds",
  "category": "economics",
  "subcategories": {
    "economics": "macroeconomics"
  },
  "info": {
    "text": "Real GDP breathes around its potential in business cycles; aggregate demand and supply explain the swings, and fiscal stabilization — automatic or discretionary — works by deliberately moving aggregate demand.",
    "citations": [
      {
        "title": "Principles of Economics 3e, §19.3 Tracking Real GDP over Time",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/19-3-tracking-real-gdp-over-time"
      },
      {
        "title": "Principles of Economics 3e, §24.2 Building a Model of Aggregate Demand and Aggregate Supply",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/24-2-building-a-model-of-aggregate-demand-and-aggregate-supply"
      },
      {
        "title": "Principles of Economics 3e, §21.4 What Causes Changes in Unemployment over the Long Run",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/21-4-what-causes-changes-in-unemployment-over-the-long-run"
      },
      {
        "title": "Principles of Economics 3e, §30.5 Automatic Stabilizers",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/30-5-automatic-stabilizers"
      },
      {
        "title": "Requiem for the American Dream: The 10 Principles of Concentration of Wealth & Power (critic's account of the redesign, deregulation, and the 2008 rescue)",
        "author": "Noam Chomsky, with Peter Hutchison, Kelly Nyks, and Jared P. Scott",
        "publisher": "Seven Stories Press",
        "year": "2017",
        "url": "https://en.wikipedia.org/wiki/Requiem_for_the_American_Dream"
      },
      {
        "title": "The General Theory of Employment, Interest and Money (the founding argument that markets do not self-correct in deep downturns)",
        "author": "John Maynard Keynes",
        "publisher": "Macmillan",
        "year": "1936",
        "url": "https://en.wikipedia.org/wiki/The_General_Theory_of_Employment,_Interest_and_Money"
      }
    ]
  },
  "clusters": [
    {
      "id": "cycle-path",
      "name": "Anatomy of a cycle",
      "color": "teal",
      "fact": "Real GDP follows a long upward path interrupted by rhythm: an expansion climbs toward a peak, a recession — a significant decline in real GDP — runs from peak to trough, and an especially deep and lengthy downturn is a depression. The economy's movement from peak to trough and back is the business cycle.",
      "terms": [
        "business cycle",
        "expansion",
        "peak",
        "trough",
        "depression"
      ],
      "seeds": [
        "business cycle",
        "expansion"
      ],
      "termInfo": {
        "business cycle": "The economy's movement from peak to trough and trough to peak — the rhythm real GDP's long climb is interrupted by.",
        "depression": "An especially lengthy and deep recession; the 1930s Great Depression is the standing example.",
        "expansion": "The long upswing of the economy from trough toward peak, as real GDP grows.",
        "peak": "The highest point of the economy, reached just before a recession begins.",
        "trough": "The lowest point of a recession, reached just before recovery begins."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/19-3-tracking-real-gdp-over-time",
            "label": "OpenStax: Tracking Real GDP over Time"
          },
          {
            "href": "wiki:Business cycle"
          }
        ]
      }
    },
    {
      "id": "demand-slope",
      "name": "The demand curve's downward slope",
      "color": "blue",
      "fact": "A higher price level means less total planned spending, for three reasons: savings stored in bank accounts buy less (the wealth effect), the same purchases take more money or credit (the interest rate effect), and domestic goods priced above foreign ones lose buyers abroad (the foreign price effect).",
      "terms": [
        "price level",
        "wealth effect",
        "interest rate effect",
        "foreign price effect"
      ],
      "seeds": [
        "price level",
        "wealth effect"
      ],
      "termInfo": {
        "foreign price effect": "When domestic prices rise while foreign prices hold, buyers shift abroad — one of the three reasons higher prices cut planned spending.",
        "interest rate effect": "As prices rise, the same purchases take more money or credit — one of the three reasons the demand curve slopes down.",
        "price level": "The average price of all goods and services produced in the economy (measured by the GDP deflator) — the demand model's vertical axis. Different from the inflation rate, which is its change.",
        "wealth effect": "A higher price level shrinks the buying power of savings held in bank accounts and assets — the first reason higher prices cut spending."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/24-2-building-a-model-of-aggregate-demand-and-aggregate-supply",
            "label": "OpenStax: Building a Model of Aggregate Demand and Aggregate Supply"
          },
          {
            "href": "wiki:Aggregate demand"
          }
        ]
      }
    },
    {
      "id": "supply-ceiling",
      "name": "The supply side and its ceiling",
      "color": "amber",
      "fact": "Aggregate supply is the total quantity of output firms will produce and sell at each price level. In the long run producers are limited to potential GDP — the maximum output possible with full employment of workers and capital — which is why the long-run aggregate supply curve stands vertical at that ceiling.",
      "terms": [
        "aggregate supply",
        "long-run aggregate supply",
        "potential GDP"
      ],
      "seeds": [
        "aggregate supply",
        "potential GDP"
      ],
      "termInfo": {
        "aggregate supply": "The total quantity of output — real GDP — that firms will produce and sell at each price level.",
        "long-run aggregate supply": "The aggregate supply curve in the long run, when producers are limited to potential GDP — it stands vertical at that ceiling.",
        "potential GDP": "The maximum output the economy can produce with full employment of workers and physical capital — also called full-employment GDP."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/24-2-building-a-model-of-aggregate-demand-and-aggregate-supply",
            "label": "OpenStax: Building a Model of Aggregate Demand and Aggregate Supply"
          },
          {
            "href": "wiki:Aggregate supply"
          }
        ]
      }
    },
    {
      "id": "unemployment-types",
      "name": "Why joblessness never reaches zero",
      "color": "magenta",
      "fact": "Even a healthy economy never reaches zero unemployment: workers spend time moving between jobs (frictional), and some lack the skills the market now demands (structural). Add the part that tracks the economy itself (cyclical) and you have the natural rate — the unemployment that remains even when things are good.",
      "terms": [
        "frictional unemployment",
        "structural unemployment",
        "cyclical unemployment",
        "natural rate of unemployment"
      ],
      "seeds": [
        "frictional unemployment",
        "natural rate of unemployment"
      ],
      "termInfo": {
        "cyclical unemployment": "The unemployment explained by the economy itself — rising in recessions and falling in expansions; a short-term problem the cycle causes.",
        "frictional unemployment": "The unemployment that occurs as workers move between jobs — searching, interviewing, relocating, and matching take time.",
        "natural rate of unemployment": "The unemployment that remains even when the economy is healthy — the combination of frictional and structural unemployment at a given time.",
        "structural unemployment": "Unemployment of people who lack the skills the labor market now values — demand has shifted away from the skills they have."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/21-4-what-causes-changes-in-unemployment-over-the-long-run",
            "label": "OpenStax: What Causes Changes in Unemployment over the Long Run"
          },
          {
            "href": "wiki:Natural rate of unemployment"
          }
        ]
      }
    },
    {
      "id": "stabilization",
      "name": "The stabilization toolkit",
      "color": "olive",
      "fact": "Fiscal policy — federal taxing and spending aimed at aggregate demand — comes in two postures: expansionary policy cuts taxes and raises spending to fight recession, contractionary policy does the reverse against inflation. Some of it is discretionary, passed as new law; some is built in as automatic stabilizers like unemployment insurance, which swell and shrink with the cycle on their own.",
      "terms": [
        "fiscal policy",
        "expansionary fiscal policy",
        "contractionary fiscal policy",
        "automatic stabilizers",
        "discretionary fiscal policy"
      ],
      "seeds": [
        "fiscal policy",
        "automatic stabilizers"
      ],
      "termInfo": {
        "automatic stabilizers": "Programs already in law — unemployment insurance, the tax code — that stimulate aggregate demand in recessions and restrain it in booms without any new legislation.",
        "contractionary fiscal policy": "The posture of higher taxes and lower spending used against a potentially inflationary boom.",
        "discretionary fiscal policy": {
          "text": "Fiscal policy enacted when the government passes a new law that explicitly changes tax or spending levels — the 2020 stimulus checks are the standing example. Its calibration is revised in hindsight: the IMF's own 2013 re-examination (Blanchard & Leigh) found forecasters had underestimated fiscal multipliers after the crisis, so austerity did more damage than its designers predicted.",
          "links": [
            {
              "href": "wiki:Austerity"
            }
          ]
        },
        "expansionary fiscal policy": "The posture of lower taxes and higher spending used to fight recessions and unemployment by boosting aggregate demand.",
        "fiscal policy": "Federal government taxing and spending aimed at aggregate demand — one of the two great policy tools for fine-tuning the economy."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/30-5-automatic-stabilizers",
            "label": "OpenStax: Automatic Stabilizers"
          },
          {
            "href": "wiki:Automatic stabilizer"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-recession",
      "term": "recession",
      "clusters": [
        0,
        3
      ],
      "fact": "A recession is the cycle's downswing — the significant decline in real GDP that runs from peak to trough — and it is when cyclical unemployment appears: the short-term joblessness caused by the weak economy itself, layered on top of the natural rate that never leaves.",
      "info": "Where the cycle's path and the labor market's fortunes meet: the downswing itself.",
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "cyclical unemployment"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    },
    {
      "id": "bridge-full-employment",
      "term": "full employment",
      "clusters": [
        2,
        3
      ],
      "fact": "Full employment is the point where the labor market and the supply side meet: the actual unemployment rate equals the natural rate, and real GDP sits at potential — the economy is producing its ceiling with exactly the joblessness its structure keeps.",
      "info": "The shared benchmark of the labor market and the supply side.",
      "relationKind": "foundation",
      "idealTerms": [
        "potential GDP",
        "natural rate of unemployment"
      ]
    },
    {
      "id": "bridge-aggregate-demand",
      "term": "aggregate demand",
      "clusters": [
        1,
        4
      ],
      "fact": "Aggregate demand — total planned spending on domestic goods and services (C + I + G + X − M) — is the hub stabilization policy moves: fiscal policy's taxing and spending raise or restrain it, and its curve slopes downward through the wealth, interest-rate, and foreign-price effects of a higher price level.",
      "info": "The demand hub the toolkit steers, whose slope the price effects explain.",
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "fiscal policy"
      ]
    }
  ],
  "lenses": [
    {
      "id": "where-on-the-route",
      "prompt": "Real GDP has been falling for three straight quarters. Which of these describe where the economy is on its route?",
      "explanation": "Falling real GDP for consecutive quarters puts the economy inside a recession — the run from peak down toward the trough it has not yet reached. Expansion is excluded because output is moving the wrong way; peak is excluded because it lies behind, at the moment the decline began; and depression waits for something worse than three quarters — an especially lengthy and deep downturn.",
      "targets": [
        "recession",
        "trough"
      ],
      "reasons": {
        "recession": "The significant decline in real GDP now underway, from peak toward trough.",
        "trough": "The destination of the decline — the lowest point before recovery, not yet reached but where the fall ends."
      }
    },
    {
      "id": "why-spending-cools",
      "prompt": "Prices across the whole economy rise sharply. Which of these describe the channels through which households and firms end up spending less?",
      "explanation": "The three channels are exactly why the demand curve slopes down. Costlier prices erode the buying power of banked savings; the same purchases demand more money or credit; and domestic goods that out-price foreign ones lose their buyers abroad. The price level is the rise itself, not a channel through which it works, and aggregate demand is the total that falls, not one of the reasons it falls.",
      "targets": [
        "wealth effect",
        "interest rate effect",
        "foreign price effect"
      ],
      "reasons": {
        "foreign price effect": "Domestic goods priced above unchanged foreign prices lose buyers to imports.",
        "interest rate effect": "The same purchases now take more money or credit, so borrowing-constrained spending shrinks.",
        "wealth effect": "Savings stored in bank accounts and assets buy less than they did, so spending from wealth cools."
      }
    },
    {
      "id": "present-at-full-employment",
      "prompt": "The economy reaches full employment. Which of these are still present?",
      "explanation": "Full employment is the unemployment rate equal to the natural rate — so whatever makes up the natural rate persists there. Frictional unemployment is people between jobs in the ordinary course of search; structural unemployment is skills the market stopped demanding; and the natural rate is precisely their sum. Cyclical unemployment is the instructive exclusion: it is the part caused by the economy being below its health, and at full employment it is gone by definition.",
      "targets": [
        "frictional unemployment",
        "structural unemployment",
        "natural rate of unemployment"
      ],
      "reasons": {
        "frictional unemployment": "People are always moving between jobs, even in the healthiest economy.",
        "natural rate of unemployment": "Full employment is defined as the actual rate equaling it — so it is definitionally present.",
        "structural unemployment": "Skills mismatches do not dissolve because the economy is healthy."
      }
    },
    {
      "id": "no-law-required",
      "prompt": "A recession hits. Tax receipts fall and unemployment checks rise — and Congress passes no new law. Which of these happened?",
      "explanation": "Nothing was legislated, yet spending moved against the downturn — that is the automatic stabilizers at work: tax receipts that fall with incomes and unemployment insurance that rises with joblessness, already written into law and requiring no new vote. Discretionary fiscal policy is excluded because it is precisely the other case, a new law explicitly changing taxes or spending; and the expansionary and contractionary postures are the directions a deliberate choice would take.",
      "targets": [
        "automatic stabilizers"
      ],
      "reasons": {
        "automatic stabilizers": "Programs already in law that stimulate demand in recessions and restrain it in booms, with no new legislation."
      }
    },
    {
      "id": "the-meeting-point",
      "prompt": "At full employment, which of these hold at the same time?",
      "explanation": "Full employment is the point where two measuring sticks agree: the unemployment rate sits at the natural rate, and real GDP sits at potential — the supply side's ceiling. Cyclical unemployment is the instructive exclusion, because it is the part of joblessness that exists only when the economy falls short of exactly this point. A recession is the opposite state of the world.",
      "targets": [
        "full employment",
        "potential GDP",
        "natural rate of unemployment"
      ],
      "reasons": {
        "natural rate of unemployment": "The actual rate has come down to it — the labor market's half of the agreement.",
        "potential GDP": "The economy produces its full-employment ceiling — the supply side's half.",
        "full employment": "The meeting point itself: unemployment equal to the natural rate while output equals potential."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "measuring-the-economy",
        "reason": "How the unemployment rate and real GDP — the series this board explains swings in — are built."
      },
      {
        "id": "money-and-central-banking",
        "reason": "The monetary half of stabilization: the Fed's levers, reserves, and the federal funds rate."
      },
      {
        "id": "drivers-of-economic-growth",
        "reason": "Long-run potential GDP and its drivers — the trend the cycle swings around."
      },
      {
        "id": "the-marxian-critique",
        "reason": "The counterpoint: the same cycles and crises read as contradictions of accumulation rather than policy problems."
      },
      {
        "id": "requiem-for-the-american-dream",
        "reason": "Chomsky's film-based account of the same decades: deregulation, the 2008 rescue, and who the redesign served."
      },
      {
        "id": "the-critics-of-capitalism",
        "reason": "Six named critics of the self-regulating market — Keynes first — with the concepts that built the stabilization toolkit."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Look at a long chart of any economy's output and two things stand out: the line climbs for decades, and the climb is anything but smooth. It breathes — up for years at a stretch, down for months, over and over. Macroeconomics names that breathing, models it, and then asks how policy might steady it. This board covers all three steps.\r\n\r\n## Naming the path\r\n\r\nThe economy's movement from peak to trough and back to peak is the **business cycle**. An **expansion** is the long upswing toward a **peak**, the highest point before things turn; a **recession** is the significant decline in real GDP that runs from the peak down to the **trough**, the low point before recovery. An especially deep and lengthy downturn earns the heavier word **depression** — the 1930s remain the example.\r\n\r\n## The model behind the swings\r\n\r\nThe modern explanation runs through aggregate demand and aggregate supply. **Aggregate demand** is total planned spending on domestic goods and services. Its curve slopes downward because of the **price level** — the average price of everything produced: higher prices shrink the buying power of savings (the **wealth effect**), make purchases cost more money or credit (the **interest rate effect**), and push domestic goods out of competition with foreign ones (the **foreign price effect**). On the other side, **aggregate supply** is the total output firms will produce at each price level; in the long run it stands vertical at **potential GDP** — the most the economy can produce with full employment of workers and capital. Swings in spending move the economy around that ceiling, which is why output and jobs rise and fall together.\r\n\r\n## The labor market's constant\r\n\r\nUnemployment never reaches zero, and most of it is not the cycle's fault. **Frictional unemployment** is the ordinary time workers spend moving between jobs — searching, interviewing, relocating. **Structural unemployment** is deeper: workers whose skills the market no longer demands. Together they make up the **natural rate of unemployment**, the level that persists even in a healthy economy. **Cyclical unemployment** is the part that does track the economy — rising in recessions, falling in expansions — and it is the part stabilization aims at.\r\n\r\n## The stabilization toolkit\r\n\r\n**Fiscal policy** is the government's use of taxing and spending to move aggregate demand. Its **expansionary** posture — tax cuts, spending increases — fights recessions; its **contractionary** posture restrains a booming, inflationary economy. **Discretionary fiscal policy** is the deliberate kind: a new law explicitly changing taxes or spending, like the 2020 stimulus checks. **Automatic stabilizers** are the built-in kind — unemployment insurance and the tax code itself — which swell support in downturns and withdraw it in booms with no new legislation at all.\r\n\r\nThe through-lines tie the board together. A **recession** is where the cycle's path and the labor market's fortunes meet — the downswing during which cyclical unemployment appears. **Full employment** is the shared benchmark: when unemployment equals the natural rate, real GDP sits at potential. And aggregate demand is the hub of it all — the slope the price effects explain is the same variable fiscal policy moves."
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
      "puzzleId": "business-cycles-and-stabilization",
      "puzzleRevision": "fnv1a32:0a6e9a95",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:business cycle": {
          "x": 891.05,
          "y": 274.69,
          "pinned": false
        },
        "term:expansion": {
          "x": 1010.18,
          "y": 256.94,
          "pinned": false
        },
        "term:peak": {
          "x": 974.21,
          "y": 338.29,
          "pinned": false
        },
        "term:trough": {
          "x": 909.3,
          "y": 384.17,
          "pinned": false
        },
        "term:depression": {
          "x": 951.16,
          "y": 166.68,
          "pinned": false
        },
        "term:price level": {
          "x": 227.06,
          "y": 310.08,
          "pinned": false
        },
        "term:wealth effect": {
          "x": 317.17,
          "y": 225.51,
          "pinned": false
        },
        "term:interest rate effect": {
          "x": 155.8,
          "y": 183.07,
          "pinned": false
        },
        "term:foreign price effect": {
          "x": 85,
          "y": 342,
          "pinned": false
        },
        "term:aggregate supply": {
          "x": 662.88,
          "y": 382.01,
          "pinned": false
        },
        "term:long-run aggregate supply": {
          "x": 753.68,
          "y": 534.12,
          "pinned": false
        },
        "term:potential GDP": {
          "x": 801.98,
          "y": 373.53,
          "pinned": false
        },
        "term:frictional unemployment": {
          "x": 546.68,
          "y": 23,
          "pinned": false
        },
        "term:structural unemployment": {
          "x": 359.57,
          "y": 69.78,
          "pinned": false
        },
        "term:cyclical unemployment": {
          "x": 718.96,
          "y": 94.55,
          "pinned": false
        },
        "term:natural rate of unemployment": {
          "x": 552.61,
          "y": 231.46,
          "pinned": false
        },
        "term:fiscal policy": {
          "x": 323.8,
          "y": 524.68,
          "pinned": false
        },
        "term:expansionary fiscal policy": {
          "x": 182.08,
          "y": 620.08,
          "pinned": false
        },
        "term:contractionary fiscal policy": {
          "x": 514.33,
          "y": 506.6,
          "pinned": false
        },
        "term:automatic stabilizers": {
          "x": 361.32,
          "y": 374.19,
          "pinned": false
        },
        "term:discretionary fiscal policy": {
          "x": 386.33,
          "y": 687,
          "pinned": false
        },
        "term:recession": {
          "x": 843.35,
          "y": 164.09,
          "pinned": false
        },
        "term:full employment": {
          "x": 734.52,
          "y": 255.2,
          "pinned": false
        },
        "term:aggregate demand": {
          "x": 211.48,
          "y": 442.2,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4072.32,
        "score": 4072.319866690609
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-21T07:13:27.300Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "business-cycles-and-stabilization",
      "puzzleRevision": "fnv1a32:0a6e9a95",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 120.97,
          "y": 295.15,
          "pinned": false
        },
        "cluster:1": {
          "x": 979.03,
          "y": 295.15,
          "pinned": false
        },
        "cluster:2": {
          "x": 550,
          "y": 143.43,
          "pinned": false
        },
        "cluster:3": {
          "x": 284.85,
          "y": 540.64,
          "pinned": false
        },
        "cluster:4": {
          "x": 815.15,
          "y": 540.64,
          "pinned": false
        }
      },
      "bridges": {
        "term:recession": {
          "x": 106.83,
          "y": 457.69,
          "pinned": false
        },
        "term:full employment": {
          "x": 465.47,
          "y": 361.93,
          "pinned": false
        },
        "term:aggregate demand": {
          "x": 771.44,
          "y": 365.85,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "business cycle",
          "expansion",
          "peak",
          "trough",
          "depression"
        ],
        "cluster:1": [
          "price level",
          "wealth effect",
          "interest rate effect",
          "foreign price effect"
        ],
        "cluster:2": [
          "aggregate supply",
          "long-run aggregate supply",
          "potential GDP"
        ],
        "cluster:3": [
          "frictional unemployment",
          "structural unemployment",
          "cyclical unemployment",
          "natural rate of unemployment"
        ],
        "cluster:4": [
          "fiscal policy",
          "expansionary fiscal policy",
          "contractionary fiscal policy",
          "automatic stabilizers",
          "discretionary fiscal policy"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "peak",
          "expansion",
          "business cycle",
          "depression",
          "trough"
        ],
        "cluster:1": [
          "wealth effect",
          "foreign price effect",
          "interest rate effect",
          "price level"
        ],
        "cluster:2": [
          "aggregate supply",
          "long-run aggregate supply",
          "potential GDP"
        ],
        "cluster:3": [
          "cyclical unemployment",
          "natural rate of unemployment",
          "structural unemployment",
          "frictional unemployment"
        ],
        "cluster:4": [
          "fiscal policy",
          "expansionary fiscal policy",
          "contractionary fiscal policy",
          "discretionary fiscal policy",
          "automatic stabilizers"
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
        "totalLength": 708.7954634805062
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-21T07:13:27.562Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "business-cycles-and-stabilization",
      "puzzleRevision": "fnv1a32:0a6e9a95",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:business cycle": {
          "x": 952.42,
          "y": 22
        },
        "term:expansion": {
          "x": 984.73,
          "y": 138.41
        },
        "term:peak": {
          "x": 1032.34,
          "y": 217.98
        },
        "term:trough": {
          "x": 1041.06,
          "y": 300.68
        },
        "term:depression": {
          "x": 965.81,
          "y": 370.03
        },
        "term:price level": {
          "x": 540.55,
          "y": 688
        },
        "term:wealth effect": {
          "x": 321.5,
          "y": 688
        },
        "term:interest rate effect": {
          "x": 100.65,
          "y": 688
        },
        "term:foreign price effect": {
          "x": 235.32,
          "y": 576.01
        },
        "term:aggregate supply": {
          "x": 466.77,
          "y": 22
        },
        "term:long-run aggregate supply": {
          "x": 703.1,
          "y": 22
        },
        "term:potential GDP": {
          "x": 849.51,
          "y": 106.79
        },
        "term:frictional unemployment": {
          "x": 1007.55,
          "y": 515.8
        },
        "term:structural unemployment": {
          "x": 936.16,
          "y": 688
        },
        "term:cyclical unemployment": {
          "x": 840.17,
          "y": 450.94
        },
        "term:natural rate of unemployment": {
          "x": 639.57,
          "y": 401.24
        },
        "term:fiscal policy": {
          "x": 319.58,
          "y": 409.93
        },
        "term:expansionary fiscal policy": {
          "x": 101.9,
          "y": 440.01
        },
        "term:contractionary fiscal policy": {
          "x": 108.2,
          "y": 218.51
        },
        "term:automatic stabilizers": {
          "x": 86.15,
          "y": 22
        },
        "term:discretionary fiscal policy": {
          "x": 281.7,
          "y": 23.08
        },
        "term:recession": {
          "x": 783.45,
          "y": 316.65
        },
        "term:full employment": {
          "x": 742.16,
          "y": 196.07
        },
        "term:aggregate demand": {
          "x": 454.03,
          "y": 357.47
        },
        "cluster:0": {
          "x": 901.91,
          "y": 247.19
        },
        "cluster:1": {
          "x": 452.29,
          "y": 558.64
        },
        "cluster:2": {
          "x": 546.34,
          "y": 182.2
        },
        "cluster:3": {
          "x": 712.29,
          "y": 637.02
        },
        "cluster:4": {
          "x": 323.24,
          "y": 233.65
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-21T07:13:27.807Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-10-23T12:48:49.042Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
