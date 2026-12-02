// Generated from content/puzzles/measuring-the-economy.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "measuring-the-economy",
  "title": "Measuring the Economy — How the Headline Numbers Are Built",
  "category": "economics",
  "subcategories": {
    "economics": "macroeconomics"
  },
  "info": {
    "text": "The economy's headline numbers — GDP, real GDP, the unemployment rate, the CPI — are each produced by a counting rule: what enters the total, who buys it, which prices are stripped out, who counts as unemployed, and what a representative basket costs.",
    "citations": [
      {
        "title": "Principles of Economics 3e, §19.1 Measuring the Size of the Economy: Gross Domestic Product",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/19-1-measuring-the-size-of-the-economy-gross-domestic-product"
      },
      {
        "title": "Principles of Economics 3e, §19.2 Adjusting Nominal Values to Real Values",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/19-2-adjusting-nominal-values-to-real-values"
      },
      {
        "title": "Principles of Economics 3e, §21.1 How Economists Define and Compute Unemployment Rate",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/21-1-how-economists-define-and-compute-unemployment-rate"
      },
      {
        "title": "Principles of Economics 3e, §22.2 How to Measure Changes in the Cost of Living",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/22-2-how-to-measure-changes-in-the-cost-of-living"
      }
    ]
  },
  "clusters": [
    {
      "id": "drawing-the-line",
      "name": "Drawing the line around output",
      "color": "teal",
      "fact": "Gross domestic product sums the value of all final goods and services produced within a country's borders in a year. Only the finished product enters the total: the truck's price already contains the tire maker's contribution, so valuing the tire again would count the same output twice. The whole discipline of the national accounts is keeping that line drawn exactly once.",
      "terms": [
        "gross domestic product",
        "final good",
        "intermediate good",
        "double counting"
      ],
      "seeds": [
        "gross domestic product",
        "final good"
      ],
      "termInfo": {
        "double counting": "The error of totaling a good's value at more than one stage — the inflation of output the final-good rule exists to prevent.",
        "final good": "A product at the furthest stage of production by year's end; only finals enter GDP, so each unit of production is counted exactly once.",
        "gross domestic product": {
          "text": "The market value of all final goods and services produced within a country's borders in a year — the boundary as well as the total. Its own inventor warned Congress in 1934 that 'the welfare of a nation can scarcely be inferred from a measurement of national income': GDP counts marketed output, and is silent on unpaid work, distribution, and welfare.",
          "links": [
            {
              "href": "wiki:Gross domestic product"
            }
          ]
        },
        "intermediate good": "A good that goes into producing another good. Its value enters GDP only through the price of the final product it becomes."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/19-1-measuring-the-size-of-the-economy-gross-domestic-product",
            "label": "OpenStax: Measuring the Size of the Economy"
          },
          {
            "href": "wiki:Gross domestic product"
          }
        ]
      }
    },
    {
      "id": "spending-tally",
      "name": "The spending tally",
      "color": "blue",
      "fact": "Every final good or service is bought by one of four claimants, and GDP can be built from their receipts: C + I + G + (X − M). Households buy consumption; firms buy investment — new capital goods, residential construction, and inventories, not stocks and bonds; governments buy goods and services, while transfer payments pay for nothing new; and exports minus imports credits the domestic producers behind what foreigners buy.",
      "terms": [
        "consumption expenditure",
        "investment expenditure",
        "government purchases",
        "net exports"
      ],
      "seeds": [
        "consumption expenditure",
        "government purchases"
      ],
      "termInfo": {
        "consumption expenditure": "Household spending on goods and services — the largest component of U.S. GDP, roughly two-thirds.",
        "government purchases": "Government spending on goods and services. Transfer payments such as pensions are excluded, because nothing new is produced in return.",
        "investment expenditure": "In the national accounts: new capital goods, residential construction, and changes in inventories. Stocks and bonds are excluded — they buy claims, not products.",
        "net exports": "Exports minus imports (X − M) — the tally's correction for what foreigners bought here versus what was bought from abroad; the sources call the difference the trade balance."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/19-1-measuring-the-size-of-the-economy-gross-domestic-product",
            "label": "OpenStax: Measuring the Size of the Economy"
          }
        ]
      }
    },
    {
      "id": "fixed-prices",
      "name": "Stripping out price changes",
      "color": "amber",
      "fact": "A nominal value is measured at the prices prevailing at the time, so its rise can mean more output or merely higher price tags. Dividing by a price index rebuilds the series at base-year prices; that real series is the one that tracks growth honestly, and in the base year itself nominal and real are equal by definition.",
      "terms": [
        "nominal GDP",
        "real GDP",
        "GDP deflator",
        "base year"
      ],
      "seeds": [
        "nominal GDP",
        "real GDP"
      ],
      "termInfo": {
        "GDP deflator": "A price index measuring the average prices of all final goods and services in the economy — the converter between nominal and real.",
        "base year": "The year whose prices are used to compute a real series; its index is 100 by definition, so nominal and real coincide there.",
        "nominal GDP": "Output valued at the prices prevailing in each year — a number in which inflation masquerades as growth.",
        "real GDP": "Nominal GDP rebuilt at base-year prices, so its changes track quantity rather than price; generally the more important of the two."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/19-2-adjusting-nominal-values-to-real-values",
            "label": "OpenStax: Adjusting Nominal Values to Real Values"
          },
          {
            "href": "wiki:Real gross domestic product"
          }
        ]
      }
    },
    {
      "id": "employment-boxes",
      "name": "Sorting the adult population",
      "color": "magenta",
      "fact": "Every adult lands in exactly one box: employed (working for pay), unemployed (out of work and actively looking within the past four weeks), or out of the labor force (not looking). Employed plus unemployed makes the labor force, whose share of all adults is the participation rate and whose unemployed share is the unemployment rate. The boxes leak at the edges: discouraged workers give up looking and so stop counting as unemployed, while the underemployed — working below their training or hours — count as employed.",
      "terms": [
        "labor force",
        "unemployment rate",
        "labor force participation rate",
        "out of the labor force",
        "discouraged worker",
        "underemployment"
      ],
      "seeds": [
        "labor force",
        "unemployment rate"
      ],
      "termInfo": {
        "discouraged worker": "Someone who has stopped looking for work and therefore counts as neither unemployed nor in the labor force — a leak that can lower the rate without a single hire.",
        "labor force": "Employed plus unemployed: everyone either working for pay or actively looking. Both headline ratios are built on it.",
        "labor force participation rate": "The labor force as a share of the adult population: how much of the society is in the market for work at all.",
        "out of the labor force": "Not working for pay and not actively looking — a third box, neither employed nor unemployed, that the two headline ratios quietly ignore.",
        "underemployment": "Working below one's training, skill, or wanted hours — counted as employed, invisible to the unemployment rate.",
        "unemployment rate": "Unemployed people as a share of the labor force, with unemployed strictly meaning jobless and actively searching within the past four weeks."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/21-1-how-economists-define-and-compute-unemployment-rate",
            "label": "OpenStax: How Economists Define and Compute Unemployment Rate"
          },
          {
            "href": "wiki:Unemployment"
          }
        ]
      }
    },
    {
      "id": "price-basket",
      "name": "The price of a basket",
      "color": "olive",
      "fact": "One representative bundle stands in for the whole price level: an index reports what the basket costs relative to a base period fixed at 100. The CPI prices the average household's basket — with a core variant stripping volatile food and energy — the producer price index watches what businesses pay for inputs, and the percentage change in these indexes is the inflation rate.",
      "terms": [
        "consumer price index",
        "basket of goods",
        "inflation rate",
        "core inflation index",
        "producer price index"
      ],
      "seeds": [
        "consumer price index",
        "inflation rate"
      ],
      "termInfo": {
        "basket of goods": "The representative bundle whose changing price stands in for the whole price level; the CPI's basket is held fixed, the deflator's recomputed each year.",
        "consumer price index": "The most-cited inflation measure: the price of a fixed basket representing the average household's purchases, relative to a base period set at 100.",
        "core inflation index": "The CPI with volatile food and energy stripped out, to expose the trend beneath the spikes.",
        "inflation rate": "The percentage change in a price level — computed from index levels as a percentage change, never by subtracting the index numbers.",
        "producer price index": "A price index based on the prices paid for supplies and inputs by producers — the business-side counterpart to the CPI."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/22-2-how-to-measure-changes-in-the-cost-of-living",
            "label": "OpenStax: How to Measure Changes in the Cost of Living"
          },
          {
            "href": "wiki:Consumer price index"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-price-index",
      "term": "price index",
      "clusters": [
        2,
        4
      ],
      "fact": "One instrument does both jobs: fix a base at 100 and report average prices relative to it. The GDP deflator is the price index covering all final goods and services in GDP; the CPI prices a fixed household basket. Either one converts a nominal number into a comparison that a changing price level cannot corrupt.",
      "info": {
        "text": "The shared tool behind deflating GDP and measuring the cost of living: a base-100 series for the price level.",
        "links": [
          {
            "href": "wiki:Price index"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "GDP deflator",
        "consumer price index"
      ]
    },
    {
      "id": "bridge-real-gdp-per-capita",
      "term": "real GDP per capita",
      "clusters": [
        0,
        2
      ],
      "fact": "The standard single-number gauge of living standards needs both counting rules at once. Output must first be drawn inside the GDP boundary, then rebuilt at base-year prices so a decade of inflation cannot masquerade as growth, and only then divided by population — a number about a person rather than a nation.",
      "info": "Where the boundary rule and the price rule meet: the headline gauge of material living standards.",
      "relationKind": "foundation",
      "idealTerms": [
        "gross domestic product",
        "real GDP"
      ]
    }
  ],
  "lenses": [
    {
      "id": "what-enters-the-total",
      "prompt": "A statistician totals the year's production. Which of these are the rule and the pitfalls that decide whether a product enters the total — rather than the total itself?",
      "explanation": "GDP itself is the measure these rules protect. A final good enters the total as the furthest stage of production; an intermediate good stays out because its value already sits inside something else's price; double counting is the error committed when the line slips and the same production is totaled twice.",
      "targets": [
        "final good",
        "intermediate good",
        "double counting"
      ],
      "reasons": {
        "double counting": "The error: valuing the same output once as a part and again as the finished product.",
        "final good": "The rule: the furthest stage of production is what the total is allowed to count.",
        "intermediate good": "The pitfall: it is genuine production, but counting it would repeat value already inside the final price."
      }
    },
    {
      "id": "houses-are-investment",
      "prompt": "A developer sells a family a newly built house. Under which tally line does that purchase enter GDP?",
      "explanation": "Households do buy houses, but the national accounts put newly built housing under investment, alongside new capital goods and inventories — buying stocks, bonds, or an existing house is a change of ownership, not new production. Consumption expenditure is the excluded case, and it is the instructive one: the family is a household, yet in the accounts a newly built residence is capital formation, not consumption.",
      "targets": [
        "investment expenditure"
      ],
      "reasons": {
        "investment expenditure": "Newly produced structures are investment in the national accounts, whoever buys them — capital goods, residential construction, and inventories, and never paper claims."
      }
    },
    {
      "id": "gasoline-spike",
      "prompt": "Gasoline prices jump across the country. Which of these measures would register the spike?",
      "explanation": "Every index here would register a fuel spike except the one built not to. The CPI prices gasoline inside the household basket; the producer price index catches it as a business input; the GDP deflator covers it among final goods and services; and the inflation rate — a percentage change in those indexes — rises with them. The core inflation index alone is designed to look straight past the spike: food and energy are stripped out of it precisely so that spikes like this one do not move it.",
      "targets": [
        "GDP deflator",
        "consumer price index",
        "inflation rate",
        "producer price index"
      ],
      "reasons": {
        "consumer price index": "Gasoline sits in the household basket, so the index moves.",
        "GDP deflator": "Fuel bought as a final good is part of GDP's price level, so the deflator catches it.",
        "inflation rate": "Computed as a percentage change in a price index, it climbs with any of them.",
        "producer price index": "Fuel is a prime example of the input prices producers pay that this index watches."
      }
    },
    {
      "id": "misleading-fall",
      "prompt": "The unemployment rate falls. Which of these concepts explain why that fall might not mean what the headline suggests?",
      "explanation": "The rate is only as honest as its boxes. Discouraged workers who stop searching are reclassified out of unemployment entirely; the underemployed stay counted as employed while working beneath their skills or hours; and unemployed people who exit the labor force shrink the rate without anyone being hired. Each can drive the headline down while the underlying need stands still. The labor force participation rate is excluded, and worth seeing why: it would not explain the fall but register it — participation dropping alongside the rate is the fingerprint of workers exiting rather than finding jobs.",
      "targets": [
        "out of the labor force",
        "discouraged worker",
        "underemployment"
      ],
      "reasons": {
        "discouraged worker": "Giving up the search moves a person from unemployed to out of the labor force — the rate falls and no one was hired.",
        "out of the labor force": "The exit door: unemployed people leaving the labor force lower the rate without improving employment.",
        "underemployment": "Counted as employed all along, yet working below training or wanted hours — a rate that looks healed while the mismatch persists."
      }
    },
    {
      "id": "what-built-the-growth-number",
      "prompt": "The news says the economy grew 3% last year — in real terms. Which of these had to go into constructing that figure?",
      "explanation": "A real growth figure is manufactured by three of the board's rules in sequence: the boundary decides what counted as this year's production, nominal GDP is the tally at current prices, and the GDP deflator strips the price movement out to leave real GDP. Two absences are deliberate. The basket of goods does not enter because the deflator's basket is recomputed from each year's actual production, not held fixed like the CPI's; and the consumer price index stays out because it measures the cost of the household basket, not the economy's output — deflating GDP is the deflator's job.",
      "targets": [
        "gross domestic product",
        "nominal GDP",
        "GDP deflator",
        "real GDP"
      ],
      "reasons": {
        "GDP deflator": "The price index that removes the year's inflation from the tally.",
        "gross domestic product": "The boundary rule that decided which production could be counted at all.",
        "nominal GDP": "The starting point: the year's output at current prices, before any price stripping.",
        "real GDP": "The destination: the same production at base-year prices — the only series whose changes are growth."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "money-and-central-banking",
        "reason": "The financial plumbing behind the numbers: what money is, how banks create it, and the central bank's levers."
      },
      {
        "id": "business-cycles-and-stabilization",
        "reason": "What the headline numbers do when they swing: cycle anatomy, the AD/AS model, and stabilization policy."
      },
      {
        "id": "drivers-of-economic-growth",
        "reason": "The long-run trend the cycles breathe around: productivity, capital deepening, and technology."
      },
      {
        "id": "the-marxian-critique",
        "reason": "The counterpoint shelf-mate: the same statistics read as ideological objects, with the Marxist critique of what GDP counts and for whom."
      },
      {
        "id": "requiem-for-the-american-dream",
        "reason": "The critic's reading of whose interests the headline numbers were built to serve."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Every news bulletin quotes three or four numbers as if they were the economy: how much it produced, whether prices are climbing, how many people cannot find work. Each of those numbers is manufactured by a counting rule, and the rule decides what the number can honestly say. This lesson walks the rules in the order statisticians build them.\r\n\r\n## Counting the year's output, once\r\n\r\n**Gross domestic product** is the value of all final goods and services produced within a country's borders in a year. The word doing the quiet work is *final*. A **final good** is a product at the furthest stage of production by year's end; an **intermediate good** is one that goes into making another good. The tire that goes into the new truck is real production, but its value already lives inside the truck's price — totaling both is **double counting**, and it would inflate the year's output with work counted twice.\r\n\r\n## Who bought it\r\n\r\nThe same total can be built from the buyer's side: every final good and service is purchased by a household, a firm, a government, or a foreign buyer. Households' **consumption expenditure** is the largest slice. Firms' **investment expenditure** means newly produced capital goods, residential construction, and inventories — not purchases of stocks and bonds, which buy claims, not products. **Government purchases** cover goods and services the state buys; pension checks transfer money without producing anything, so they stay out. **Net exports** add what foreigners bought here and subtract what was bought from abroad, because it left the country rather than entering domestic production.\r\n\r\n## Real against nominal\r\n\r\nProducing more is not the same as charging more. A **nominal GDP** figure is tallied at each year's own prices, so part of any rise is just inflation. Pick a **base year**, price every year's production at its prices, and the result — **real GDP** — moves only when quantity moves. The converter is the **GDP deflator**, a price index covering everything in GDP: divide nominal by the deflator and you have real.\r\n\r\n## Who counts as unemployed\r\n\r\nThe adult population splits three ways: employed (working for pay), unemployed (jobless and actively searching in the past four weeks), or **out of the labor force** (not searching). Employed plus unemployed form the **labor force**. The **unemployment rate** is the unemployed share of that force; the **labor force participation rate** is the force's share of all adults. Both ratios inherit the boxes' leaks: a **discouraged worker** who stops searching leaves unemployment and the labor force at a stroke, and the **underemployed** — working below their training or wanted hours — are counted simply as employed. A falling rate is not always a healing labor market.\r\n\r\n## The price of a basket\r\n\r\nPrices are summarized the way surveys summarize opinions: ask a representative sample and weight it. A **basket of goods** stands in for typical purchases, and an index reports its cost relative to a base period fixed at 100. The **consumer price index** prices the household basket; the **producer price index** watches what businesses pay for inputs; the **core inflation index** strips the volatile food and energy items to see the trend beneath them. The **inflation rate** is the percentage change in such an index — never the bare subtraction of one index level from another.\r\n\r\nTwo numbers tie the jobs together. A **price index** is the shared instrument: deflating output and pricing the household basket are the same base-100 move on different baskets. And **real GDP per capita** — boundary-counted output, rebuilt at base-year prices, divided by population — is the single most-quoted gauge of material living standards, wearing three counting rules at once."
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
      "puzzleId": "measuring-the-economy",
      "puzzleRevision": "fnv1a32:fc1d614c",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:gross domestic product": {
          "x": 525.04,
          "y": 214.73,
          "pinned": false
        },
        "term:final good": {
          "x": 393.09,
          "y": 283.45,
          "pinned": false
        },
        "term:intermediate good": {
          "x": 473.77,
          "y": 51.74,
          "pinned": false
        },
        "term:double counting": {
          "x": 370.33,
          "y": 158.68,
          "pinned": false
        },
        "term:consumption expenditure": {
          "x": 504.91,
          "y": 427.96,
          "pinned": false
        },
        "term:investment expenditure": {
          "x": 512.5,
          "y": 617.58,
          "pinned": false
        },
        "term:government purchases": {
          "x": 663.84,
          "y": 519.58,
          "pinned": false
        },
        "term:net exports": {
          "x": 388.23,
          "y": 530.17,
          "pinned": false
        },
        "term:nominal GDP": {
          "x": 858.94,
          "y": 54.83,
          "pinned": false
        },
        "term:real GDP": {
          "x": 755.99,
          "y": 23,
          "pinned": false
        },
        "term:GDP deflator": {
          "x": 767.38,
          "y": 133.09,
          "pinned": false
        },
        "term:base year": {
          "x": 968.54,
          "y": 72.36,
          "pinned": false
        },
        "term:labor force": {
          "x": 192.49,
          "y": 377.83,
          "pinned": false
        },
        "term:unemployment rate": {
          "x": 262.01,
          "y": 260.68,
          "pinned": false
        },
        "term:labor force participation rate": {
          "x": 200.75,
          "y": 555.91,
          "pinned": false
        },
        "term:out of the labor force": {
          "x": 91.3,
          "y": 256.09,
          "pinned": false
        },
        "term:discouraged worker": {
          "x": 329.41,
          "y": 403.84,
          "pinned": false
        },
        "term:underemployment": {
          "x": 69.25,
          "y": 419.16,
          "pinned": false
        },
        "term:consumer price index": {
          "x": 808.01,
          "y": 276.24,
          "pinned": false
        },
        "term:basket of goods": {
          "x": 942.73,
          "y": 193.23,
          "pinned": false
        },
        "term:inflation rate": {
          "x": 681.15,
          "y": 365.45,
          "pinned": false
        },
        "term:core inflation index": {
          "x": 965.68,
          "y": 349.81,
          "pinned": false
        },
        "term:producer price index": {
          "x": 823.13,
          "y": 449.57,
          "pinned": false
        },
        "term:price index": {
          "x": 676.97,
          "y": 212.68,
          "pinned": false
        },
        "term:real GDP per capita": {
          "x": 633.53,
          "y": 74.7,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4062.63,
        "score": 4062.629095929995
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-21T06:13:59.677Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "measuring-the-economy",
      "puzzleRevision": "fnv1a32:fc1d614c",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 134.1,
          "y": 296.75,
          "pinned": false
        },
        "cluster:1": {
          "x": 965.9,
          "y": 296.75,
          "pinned": false
        },
        "cluster:2": {
          "x": 292.96,
          "y": 536.44,
          "pinned": false
        },
        "cluster:3": {
          "x": 550,
          "y": 148.61,
          "pinned": false
        },
        "cluster:4": {
          "x": 807.04,
          "y": 536.44,
          "pinned": false
        }
      },
      "bridges": {
        "term:price index": {
          "x": 575.87,
          "y": 547.16,
          "pinned": false
        },
        "term:real GDP per capita": {
          "x": 339.18,
          "y": 364.55,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "gross domestic product",
          "final good",
          "intermediate good",
          "double counting"
        ],
        "cluster:1": [
          "consumption expenditure",
          "investment expenditure",
          "government purchases",
          "net exports"
        ],
        "cluster:2": [
          "nominal GDP",
          "real GDP",
          "GDP deflator",
          "base year"
        ],
        "cluster:3": [
          "labor force",
          "unemployment rate",
          "labor force participation rate",
          "out of the labor force",
          "discouraged worker",
          "underemployment"
        ],
        "cluster:4": [
          "consumer price index",
          "basket of goods",
          "inflation rate",
          "core inflation index",
          "producer price index"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "double counting",
          "intermediate good",
          "gross domestic product",
          "final good"
        ],
        "cluster:1": [
          "government purchases",
          "consumption expenditure",
          "investment expenditure",
          "net exports"
        ],
        "cluster:2": [
          "real GDP",
          "GDP deflator",
          "nominal GDP",
          "base year"
        ],
        "cluster:3": [
          "underemployment",
          "discouraged worker",
          "labor force participation rate",
          "out of the labor force",
          "unemployment rate",
          "labor force"
        ],
        "cluster:4": [
          "inflation rate",
          "core inflation index",
          "producer price index",
          "consumer price index",
          "basket of goods"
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
        "totalLength": 622.6983839708176
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-21T06:13:59.953Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "measuring-the-economy",
      "puzzleRevision": "fnv1a32:fc1d614c",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:gross domestic product": {
          "x": 416.51,
          "y": 313.57
        },
        "term:final good": {
          "x": 381.62,
          "y": 688
        },
        "term:intermediate good": {
          "x": 245.58,
          "y": 688
        },
        "term:double counting": {
          "x": 128.42,
          "y": 590.26
        },
        "term:consumption expenditure": {
          "x": 208.07,
          "y": 438.34
        },
        "term:investment expenditure": {
          "x": 89.3,
          "y": 291.36
        },
        "term:government purchases": {
          "x": 130.79,
          "y": 113.56
        },
        "term:net exports": {
          "x": 339.19,
          "y": 126.71
        },
        "term:nominal GDP": {
          "x": 1002.02,
          "y": 205.41
        },
        "term:real GDP": {
          "x": 703.1,
          "y": 358.87
        },
        "term:GDP deflator": {
          "x": 908.7,
          "y": 122.79
        },
        "term:base year": {
          "x": 1010.39,
          "y": 319.47
        },
        "term:labor force": {
          "x": 938.09,
          "y": 431.21
        },
        "term:unemployment rate": {
          "x": 1026.45,
          "y": 529.44
        },
        "term:labor force participation rate": {
          "x": 915.88,
          "y": 688
        },
        "term:out of the labor force": {
          "x": 700.02,
          "y": 688
        },
        "term:discouraged worker": {
          "x": 522.35,
          "y": 688
        },
        "term:underemployment": {
          "x": 599.79,
          "y": 560.64
        },
        "term:consumer price index": {
          "x": 637.01,
          "y": 244.91
        },
        "term:basket of goods": {
          "x": 260.06,
          "y": 22
        },
        "term:inflation rate": {
          "x": 401.91,
          "y": 22
        },
        "term:core inflation index": {
          "x": 623.3,
          "y": 22
        },
        "term:producer price index": {
          "x": 803.11,
          "y": 22
        },
        "term:price index": {
          "x": 745.65,
          "y": 148.73
        },
        "term:real GDP per capita": {
          "x": 572.8,
          "y": 404.74
        },
        "cluster:0": {
          "x": 407.22,
          "y": 527.91
        },
        "cluster:1": {
          "x": 254.5,
          "y": 242.26
        },
        "cluster:2": {
          "x": 848.09,
          "y": 286.52
        },
        "cluster:3": {
          "x": 778.07,
          "y": 501.45
        },
        "cluster:4": {
          "x": 489.48,
          "y": 143.12
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-21T06:14:00.166Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "auto",
    "savedAt": "2026-10-21T06:13:59.461Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
