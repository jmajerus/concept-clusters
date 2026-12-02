// Generated from content/puzzles/money-and-central-banking.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "money-and-central-banking",
  "title": "Money and Central Banking — What Money Is and Who Steers It",
  "category": "economics",
  "subcategories": {
    "economics": "macroeconomics"
  },
  "info": {
    "text": "Money is defined by its jobs, graded by liquidity into the M1 and M2 totals, created by ordinary banks whenever they lend, and steered by a central bank whose bond purchases move the reserves that lending multiplies.",
    "citations": [
      {
        "title": "Principles of Economics 3e, §27.1 Defining Money by Its Functions",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/27-1-defining-money-by-its-functions"
      },
      {
        "title": "Principles of Economics 3e, §27.2 Measuring Money: Currency, M1, and M2",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/27-2-measuring-money-currency-m1-and-m2"
      },
      {
        "title": "Principles of Economics 3e, §27.4 How Banks Create Money",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/27-4-how-banks-create-money"
      },
      {
        "title": "Principles of Economics 3e, §28.3 How a Central Bank Executes Monetary Policy",
        "author": "Steven A. Greenlaw, David Shapiro, and Daniel MacDonald",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/28-3-how-a-central-bank-executes-monetary-policy"
      },
      {
        "title": "Stabilizing an Unstable Economy / the financial instability hypothesis (the fragility account of banking systems like the one described here)",
        "author": "Hyman P. Minsky",
        "publisher": "McGraw-Hill",
        "year": "1986",
        "url": "https://en.wikipedia.org/wiki/Hyman_Minsky"
      }
    ]
  },
  "clusters": [
    {
      "id": "jobs-of-money",
      "name": "The jobs money does",
      "color": "teal",
      "fact": "Anything that serves as money must do three jobs at once: act as the accepted intermediary between buyer and seller, measure value the way a ruler measures length, and hold purchasing power over time. Barter fails at the first job unless two people each happen to want exactly what the other offers — the problem that makes an accepted intermediary worth having.",
      "terms": [
        "medium of exchange",
        "unit of account",
        "store of value",
        "barter",
        "double coincidence of wants"
      ],
      "seeds": [
        "medium of exchange",
        "barter"
      ],
      "termInfo": {
        "barter": "Trading one good or service directly for another — a system that works only when each side wants exactly what the other offers.",
        "double coincidence of wants": "The barter requirement that two people each want precisely what the other can provide — the failure that an accepted intermediary eliminates.",
        "medium of exchange": "Money's role as the accepted intermediary between buyer and seller, so any sale can pair with any purchase.",
        "store of value": "Money's ability to hold purchasing power over time, so earnings need not be spent the moment they arrive.",
        "unit of account": "Money as the common measuring stick in which all prices and values are quoted — the ruler by which value is measured."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/27-1-defining-money-by-its-functions",
            "label": "OpenStax: Defining Money by Its Functions"
          },
          {
            "href": "wiki:Medium of exchange"
          }
        ]
      }
    },
    {
      "id": "forms-of-money",
      "name": "What money is made of",
      "color": "blue",
      "fact": "Money's value can live in the material itself — gold, silver, cowrie shells valued even as objects — or in a promise redeemable for such a material, or in nothing but a government's decree and the public's shared faith that the paper will still be accepted tomorrow.",
      "terms": [
        "fiat money",
        "commodity money",
        "commodity-backed currencies"
      ],
      "seeds": [
        "fiat money",
        "commodity money"
      ],
      "termInfo": {
        "commodity money": "Items used as money that also have value as objects in their own right — gold, silver, cowrie shells.",
        "commodity-backed currencies": "Paper currency whose value is backed by a commodity — gold or silver — held at a bank and redeemable for it.",
        "fiat money": "Money with no intrinsic value, declared legal tender by a government; its only backing is universal faith that it will be accepted."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/27-1-defining-money-by-its-functions",
            "label": "OpenStax: Defining Money by Its Functions"
          },
          {
            "href": "wiki:Fiat money"
          }
        ]
      }
    },
    {
      "id": "measuring-supply",
      "name": "Measuring the money supply",
      "color": "amber",
      "fact": "The published totals grade assets by how quickly they can be spent. M1 counts coins and currency in circulation, checkable (demand) deposits, and savings deposits; M2 takes M1 and adds money market funds and certificates of deposit — money committed for months or years. The boundaries move as banking technology blurs them: in May 2020, savings deposits shifted into M1.",
      "terms": [
        "M1 money supply",
        "currency in circulation",
        "demand deposit",
        "savings deposit",
        "M2 money supply",
        "money market fund",
        "certificate of deposit"
      ],
      "seeds": [
        "M1 money supply",
        "currency in circulation"
      ],
      "termInfo": {
        "M1 money supply": "The narrow money total: coins and currency in circulation, checkable (demand) deposits, and — since May 2020 — savings deposits.",
        "M2 money supply": "The broad money total: M1 plus money market funds, certificates of deposit, and other time deposits — money with a step or a wait between wanting to spend and spending.",
        "certificate of deposit": "A deposit committed to the bank for months or years in exchange for a higher interest rate; the least liquid common component of M2.",
        "currency in circulation": "The bills and coins held by the public — outside bank vaults and the Treasury — the most liquid component of M1.",
        "demand deposit": "Money in a checking account, payable to the depositor on demand by check or debit card; a core component of M1.",
        "money market fund": "A fund pooling many investors' deposits into safe short-term assets; part of M2 but not M1.",
        "savings deposit": "A deposit not spendable by check directly but accessible through the bank; reclassified into M1 in May 2020 as banking blurred the line."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/27-2-measuring-money-currency-m1-and-m2",
            "label": "OpenStax: Measuring Money: Currency, M1, and M2"
          },
          {
            "href": "wiki:Money supply"
          }
        ]
      }
    },
    {
      "id": "lending-multiplies",
      "name": "How lending multiplies",
      "color": "magenta",
      "fact": "A bank's balance sheet records loans as assets and deposits as liabilities. Of each deposit the Fed requires a slice to be held as required reserves; whatever a bank holds beyond that is excess reserves — loanable money. When lent, spent, and redeposited through the system, that loanable money is multiplied by one divided by the reserve ratio — the textbook story of how a single deposit becomes many.",
      "terms": [
        "bank balance sheet",
        "required reserves",
        "excess reserves",
        "money multiplier"
      ],
      "seeds": [
        "required reserves",
        "money multiplier"
      ],
      "termInfo": {
        "bank balance sheet": "The T-account accounting of a bank: loans and reserves as assets on one side, deposits as liabilities on the other — the frame in which money creation happens.",
        "excess reserves": "Whatever a bank holds beyond its required reserves — the loanable raw material that the multiplier turns into system-wide money.",
        "money multiplier": {
          "text": "One divided by the reserve requirement — the textbook arithmetic of how an initial loanable deposit becomes system-wide money. Modern central banks themselves tell a different story: the Bank of England's 2014 account rejects the multiplier outright, describing banks as creating deposits when they lend and obtaining reserves afterwards, with policy constraining lending through interest rates rather than reserve quantities. The multiplier survives as a teaching device, not a description of modern operations.",
          "links": [
            {
              "href": "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy",
              "label": "Bank of England: Money creation in the modern economy"
            }
          ]
        },
        "required reserves": "The dollar amount of deposits a bank is legally required to hold rather than lend — the share of each deposit kept back."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/27-4-how-banks-create-money",
            "label": "OpenStax: How Banks Create Money"
          },
          {
            "href": "wiki:Money multiplier"
          }
        ]
      }
    },
    {
      "id": "central-bank-steers",
      "name": "Steering from the central bank",
      "color": "olive",
      "fact": "Monetary policy is the nation's central bank — in the United States, the Federal Reserve — manipulating interest rates and credit conditions. The Fed sets the reserve requirement, stands ready to lend to banks at the discount rate, and above all buys and sells government bonds in open market operations to steer its target: the federal funds rate banks charge one another overnight. In crises it scales the bond buying up into quantitative easing.",
      "terms": [
        "Federal Reserve",
        "monetary policy",
        "reserve requirement",
        "open market operations",
        "discount rate",
        "federal funds rate",
        "quantitative easing"
      ],
      "seeds": [
        "Federal Reserve",
        "monetary policy"
      ],
      "termInfo": {
        "Federal Reserve": "The United States' central bank: the institution that conducts monetary policy, lends to banks at the discount window, and buys and sells government bonds.",
        "discount rate": "The interest rate the Fed charges banks for borrowing from it directly — one of the three traditional tools, though rarely the one in active use.",
        "federal funds rate": "The overnight interest rate commercial banks charge one another — the specific rate the Fed targets with open market operations.",
        "monetary policy": "The manipulation of interest rates and credit conditions by a nation's central bank, to affect borrowing, spending, and inflation.",
        "open market operations": "The central bank's buying and selling of government bonds — the most common monetary policy tool, adding or draining bank reserves.",
        "quantitative easing": "The crisis-scale purchase of long-term government and private mortgage-backed securities, deployed when conventional rates approach zero.",
        "reserve requirement": "The percentage of each bank's deposits it is legally required to hold in reserve — set by the Fed, but rarely changed as an active policy lever."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/principles-economics-3e/pages/28-3-how-a-central-bank-executes-monetary-policy",
            "label": "OpenStax: How a Central Bank Executes Monetary Policy"
          },
          {
            "href": "wiki:Federal Reserve"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-liquidity",
      "term": "liquidity",
      "clusters": [
        0,
        2
      ],
      "fact": "Liquidity is how quickly a financial asset can be turned into a purchase — money's exchange job itself. It is the grading criterion behind the money-supply totals: M1 gathers the assets that are nearly spending-ready, and each step out toward M2 trades a little readiness for a little more yield.",
      "info": "The quality the money-supply measures grade: closeness to money's exchange job.",
      "relationKind": "foundation",
      "idealTerms": [
        "medium of exchange",
        "M1 money supply"
      ]
    },
    {
      "id": "bridge-reserves",
      "term": "reserves",
      "clusters": [
        4,
        3
      ],
      "fact": "Reserves are where the central bank's levers meet the banks' lending machine: open market operations add reserves to or drain them from bank accounts, and whatever banks hold beyond their requirement is excess reserves — the raw material the multiplier turns into loans and new deposits.",
      "info": "The balances through which central-bank action becomes bank lending.",
      "relationKind": "dynamic",
      "idealTerms": [
        "open market operations",
        "excess reserves"
      ],
      "direction": {
        "kind": "through",
        "from": 4,
        "to": 3
      }
    },
    {
      "id": "bridge-money-supply",
      "term": "money supply",
      "clusters": [
        2,
        4
      ],
      "fact": "The stock the central bank steers is the stock the published totals measure: bond purchases expand the quantity of deposits that M1 and M2 count, and the same operations move the overnight rate banks pay to fund themselves.",
      "info": "The quantity both sides of the board are about: created by banks, measured as M1/M2, steered by the Fed.",
      "relationKind": "foundation",
      "idealTerms": [
        "M2 money supply",
        "monetary policy"
      ]
    }
  ],
  "lenses": [
    {
      "id": "stranded-in-a-barter-town",
      "prompt": "You are stranded in a town that trades only by swapping goods directly. Which of these names the problem you face, and which names the property of money that solves it?",
      "explanation": "Direct swapping is barter, and its weakness has a name: you must find someone who both has what you want and wants what you have. A medium of exchange is the property that dissolves that problem — everyone accepts it, so you sell to whoever wants what you offer and buy from whoever has what you need, without the wants matching.",
      "targets": [
        "double coincidence of wants",
        "medium of exchange"
      ],
      "reasons": {
        "double coincidence of wants": "The problem: both parties must want exactly what the other can provide.",
        "medium of exchange": "The solving property: an accepted intermediary that lets any sale pair with any purchase."
      }
    },
    {
      "id": "backed-by-something",
      "prompt": "Which of these describe money whose value comes from something other than government decree alone?",
      "explanation": "Commodity money carries value in the material itself — gold, silver, cowrie shells valued even as objects. Commodity-backed currencies are paper promises redeemable for such a material. Fiat money is the excluded case by definition: its only backing is a government decree and the public's shared faith, with no redeemable substance behind it.",
      "targets": [
        "commodity money",
        "commodity-backed currencies"
      ],
      "reasons": {
        "commodity money": "The material is itself valuable for uses beyond serving as money.",
        "commodity-backed currencies": "Paper whose worth rests on a promise that it can be exchanged for a valued material."
      }
    },
    {
      "id": "inside-m2-not-m1",
      "prompt": "Which of these sit inside M2 but outside M1, as measured today?",
      "explanation": "The two answers are exactly the committed money: money market funds pool investors' deposits into safe short-term assets, and certificates of deposit lock money up for months or years for a higher rate. Savings deposits are the instructive exclusion — they used to sit outside M1, but in May 2020 the Fed moved them in, so today they are inside both totals. Demand deposits never left M1.",
      "targets": [
        "certificate of deposit",
        "money market fund"
      ],
      "reasons": {
        "certificate of deposit": "Money promised to the bank for a fixed term — the definition of too committed for M1.",
        "money market fund": "Pooled, safely invested, and spendable only after a step — outside M1, inside M2."
      }
    },
    {
      "id": "the-arithmetic-of-creation",
      "prompt": "A customer deposits $1,000 in a bank operating under a 10% reserve ratio. Which of these is the piece of arithmetic that says how much money the whole banking system can create from that deposit?",
      "explanation": "The money multiplier — one divided by the reserve ratio, here ten — is the piece of arithmetic that turns one bank's loanable dollars into the system-wide total of new money. The required reserves are the slice held back, and the excess reserves are the loanable remainder; both are quantities the multiplier acts on, not the multiplier itself.",
      "targets": [
        "money multiplier"
      ],
      "reasons": {
        "money multiplier": "One divided by the reserve ratio — the number of times a loanable dollar re-deposits itself into new money."
      }
    },
    {
      "id": "lowering-the-rates",
      "prompt": "The Federal Reserve wants to push interest rates down. Which of these does it act on or set directly?",
      "explanation": "To push rates down the Fed acts on the market where banks lend to each other overnight: it buys bonds in open market operations, which adds reserves and pushes the federal funds rate toward its stated target. The discount rate is also directly the Fed's to set — the price of borrowing from the Fed itself. Quantitative easing is excluded because it is the crisis-scale version of bond buying, not the routine lever, and the reserve requirement because the Fed almost never moves it.",
      "targets": [
        "open market operations",
        "discount rate",
        "federal funds rate"
      ],
      "reasons": {
        "discount rate": "The interest rate for banks borrowing from the Fed — the Fed's own price to set.",
        "federal funds rate": "The overnight rate the Fed targets and steers with its operations.",
        "open market operations": "The working lever: bond purchases that add reserves and push the target rate down."
      }
    },
    {
      "id": "when-the-fed-buys-bonds",
      "prompt": "When the Federal Reserve buys bonds, which of these grow as a result?",
      "explanation": "The growth runs through the whole board. The purchase credits bank accounts first, so reserves grow; whatever sits beyond requirement is excess reserves, ready to lend; and as those loans are spent and redeposited, the totals grow — M1 first with the new deposits, M2 with them, and the generic money supply with both. The money multiplier is the instructive exclusion: the ratio itself does not change when the Fed buys bonds — what grows is the quantity it multiplies.",
      "targets": [
        "reserves",
        "excess reserves",
        "M1 money supply",
        "M2 money supply",
        "money supply"
      ],
      "reasons": {
        "M1 money supply": "the new loans become new deposits, which M1 counts.",
        "M2 money supply": "everything in M1 is in M2, so the broader total grows too.",
        "excess reserves": "balances beyond requirement swell until the banks lend them out.",
        "money supply": "the generic stock of money in the economy rises.",
        "reserves": "the first and most direct effect — the purchase credits banks' reserve accounts."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "measuring-the-economy",
        "reason": "The headline numbers the money supply feeds into — GDP, real GDP, and the price indexes the Fed watches."
      },
      {
        "id": "business-cycles-and-stabilization",
        "reason": "What monetary policy is for: the business cycles that stabilization policy fights."
      },
      {
        "id": "drivers-of-economic-growth",
        "reason": "The long-run growth that saving and investment feed through capital deepening."
      },
      {
        "id": "the-marxian-critique",
        "reason": "The counterpoint to this board's orthodox account of money and banking — including the endogenous-money critique of the multiplier taught here."
      },
      {
        "id": "requiem-for-the-american-dream",
        "reason": "The critic's account of the Fed-centered rescue and money creation this board explains mechanically."
      },
      {
        "id": "the-critics-of-capitalism",
        "reason": "Minsky's financial instability hypothesis — the fragility critique of the banking machine this board describes."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Money is such an ordinary fact of life that its strangeness hides: nearly everything traded in a modern economy is traded for pieces of paper and ledger entries that no one can eat, wear, or burn — and it works because everyone believes everyone else will accept them too. This board follows money from what it is to who steers it.\r\n\r\n## What money is\r\n\r\nEconomists define money by its jobs, not its material. A **medium of exchange** is the accepted intermediary that spares traders the impossible bargaining of **barter**, where I must want exactly what you have and you must want exactly what I have — the **double coincidence of wants**. A **unit of account** is the measuring stick prices are quoted in; a **store of value** carries purchasing power from payday to grocery day. What money is made of is a separate question: **commodity money** (gold, silver, cowrie shells) is valued as an object too; **commodity-backed currencies** are paper promises redeemable for such material; **fiat money** — every modern currency — is backed by nothing but a government's decree and shared faith.\r\n\r\n## Measuring the money supply\r\n\r\nThe money supply is graded by **liquidity** — how quickly an asset can become a purchase. The narrow total, **M1 money supply**, counts **currency in circulation**, checkable **demand deposits**, and **savings deposits**. The broad total, **M2 money supply**, adds money that is committed for a while: **money market funds** and **certificates of deposit**. The lines are redrawn as banking evolves — in 2020 savings deposits moved into M1.\r\n\r\n## How banks create money\r\n\r\nMoney is created mostly not by printing but by lending. On a **bank balance sheet**, deposits are liabilities and loans are assets. Regulation requires banks to hold **required reserves** — a set fraction of deposits — and anything beyond that is **excess reserves**, which the bank may lend. When lent, spent, and redeposited elsewhere, each round leaves a new deposit behind: the **money multiplier**, one divided by the reserve fraction, says how many times over a single deposit becomes system-wide money.\r\n\r\n## Steering from the central bank\r\n\r\nThe **Federal Reserve** conducts **monetary policy**: manipulating interest rates and credit conditions. Its levers are the **reserve requirement** it sets, the **discount rate** at which it lends to banks directly, and — its working tool — **open market operations**, buying and selling government bonds to add or drain reserves. These operations steer the **federal funds rate**, the overnight rate banks charge each other. In crises the same bond buying scales up into **quantitative easing**.\r\n\r\nThe through-lines: **reserves** are where the Fed's levers meet the banks' lending machine, since bond purchases change the very balances banks lend from. And the **money supply** ties the whole story together — created by banks, graded as M1 and M2, and steered by the central bank that depends on the banking system's multiplier to make its levers bite."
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
      "puzzleId": "money-and-central-banking",
      "puzzleRevision": "fnv1a32:3c292044",
      "board": {
        "width": 1220,
        "height": 790
      },
      "nodes": {
        "term:medium of exchange": {
          "x": 711.21,
          "y": 299.98,
          "pinned": false
        },
        "term:unit of account": {
          "x": 858,
          "y": 339.23,
          "pinned": false
        },
        "term:store of value": {
          "x": 824.81,
          "y": 203.91,
          "pinned": false
        },
        "term:barter": {
          "x": 599.16,
          "y": 247.8,
          "pinned": false
        },
        "term:double coincidence of wants": {
          "x": 671.96,
          "y": 114.36,
          "pinned": false
        },
        "term:fiat money": {
          "x": 896.12,
          "y": 102.97,
          "pinned": false
        },
        "term:commodity money": {
          "x": 1011.1,
          "y": 49.64,
          "pinned": false
        },
        "term:commodity-backed currencies": {
          "x": 1001.14,
          "y": 229.66,
          "pinned": false
        },
        "term:M1 money supply": {
          "x": 581.12,
          "y": 517.26,
          "pinned": false
        },
        "term:currency in circulation": {
          "x": 688.91,
          "y": 645.73,
          "pinned": false
        },
        "term:demand deposit": {
          "x": 578.43,
          "y": 767,
          "pinned": false
        },
        "term:savings deposit": {
          "x": 515.18,
          "y": 643.56,
          "pinned": false
        },
        "term:M2 money supply": {
          "x": 502.47,
          "y": 398.44,
          "pinned": false
        },
        "term:money market fund": {
          "x": 424.41,
          "y": 525.71,
          "pinned": false
        },
        "term:certificate of deposit": {
          "x": 755.79,
          "y": 468.16,
          "pinned": false
        },
        "term:bank balance sheet": {
          "x": 230.54,
          "y": 566.56,
          "pinned": false
        },
        "term:required reserves": {
          "x": 75.55,
          "y": 534.91,
          "pinned": false
        },
        "term:excess reserves": {
          "x": 175.59,
          "y": 424.9,
          "pinned": false
        },
        "term:money multiplier": {
          "x": 123.68,
          "y": 678.99,
          "pinned": false
        },
        "term:Federal Reserve": {
          "x": 240.24,
          "y": 174.34,
          "pinned": false
        },
        "term:monetary policy": {
          "x": 265.64,
          "y": 314.48,
          "pinned": false
        },
        "term:reserve requirement": {
          "x": 410.27,
          "y": 257.91,
          "pinned": false
        },
        "term:open market operations": {
          "x": 107.01,
          "y": 270.93,
          "pinned": false
        },
        "term:discount rate": {
          "x": 117.34,
          "y": 113.02,
          "pinned": false
        },
        "term:federal funds rate": {
          "x": 231.59,
          "y": 23,
          "pinned": false
        },
        "term:quantitative easing": {
          "x": 380.4,
          "y": 92.91,
          "pinned": false
        },
        "term:liquidity": {
          "x": 625.98,
          "y": 402.09,
          "pinned": false
        },
        "term:reserves": {
          "x": 56.92,
          "y": 404.33,
          "pinned": false
        },
        "term:money supply": {
          "x": 369.44,
          "y": 397.72,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4850.42,
        "score": 4850.423732015212
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-21T06:46:16.698Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "money-and-central-banking",
      "puzzleRevision": "fnv1a32:3c292044",
      "board": {
        "width": 1220,
        "height": 790
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 143.88,
          "y": 356.43,
          "pinned": false
        },
        "cluster:1": {
          "x": 928.87,
          "y": 569.46,
          "pinned": false
        },
        "cluster:2": {
          "x": 371.73,
          "y": 596.99,
          "pinned": false
        },
        "cluster:3": {
          "x": 1045.34,
          "y": 311.89,
          "pinned": false
        },
        "cluster:4": {
          "x": 560.19,
          "y": 180.23,
          "pinned": false
        }
      },
      "bridges": {
        "term:liquidity": {
          "x": 353.97,
          "y": 380.54,
          "pinned": false
        },
        "term:reserves": {
          "x": 822.56,
          "y": 226.26,
          "pinned": false
        },
        "term:money supply": {
          "x": 465.96,
          "y": 388.61,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "medium of exchange",
          "unit of account",
          "store of value",
          "barter",
          "double coincidence of wants"
        ],
        "cluster:1": [
          "fiat money",
          "commodity money",
          "commodity-backed currencies"
        ],
        "cluster:2": [
          "M1 money supply",
          "currency in circulation",
          "demand deposit",
          "savings deposit",
          "M2 money supply",
          "money market fund",
          "certificate of deposit"
        ],
        "cluster:3": [
          "bank balance sheet",
          "required reserves",
          "excess reserves",
          "money multiplier"
        ],
        "cluster:4": [
          "Federal Reserve",
          "monetary policy",
          "reserve requirement",
          "open market operations",
          "discount rate",
          "federal funds rate",
          "quantitative easing"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "store of value",
          "unit of account",
          "double coincidence of wants",
          "medium of exchange",
          "barter"
        ],
        "cluster:1": [
          "fiat money",
          "commodity-backed currencies",
          "commodity money"
        ],
        "cluster:2": [
          "M1 money supply",
          "M2 money supply",
          "certificate of deposit",
          "currency in circulation",
          "money market fund",
          "savings deposit",
          "demand deposit"
        ],
        "cluster:3": [
          "excess reserves",
          "bank balance sheet",
          "required reserves",
          "money multiplier"
        ],
        "cluster:4": [
          "discount rate",
          "open market operations",
          "reserve requirement",
          "quantitative easing",
          "federal funds rate",
          "Federal Reserve",
          "monetary policy"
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
        "totalLength": 865.2858004328608
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-21T06:46:16.945Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "money-and-central-banking",
      "puzzleRevision": "fnv1a32:3c292044",
      "board": {
        "width": 1220,
        "height": 790
      },
      "nodes": {
        "term:medium of exchange": {
          "x": 718.43,
          "y": 331.16
        },
        "term:unit of account": {
          "x": 466.31,
          "y": 123.16
        },
        "term:store of value": {
          "x": 562.38,
          "y": 22
        },
        "term:barter": {
          "x": 676.4,
          "y": 22
        },
        "term:double coincidence of wants": {
          "x": 758.66,
          "y": 141.84
        },
        "term:fiat money": {
          "x": 877.24,
          "y": 22.07
        },
        "term:commodity money": {
          "x": 1000.79,
          "y": 64.86
        },
        "term:commodity-backed currencies": {
          "x": 1109.65,
          "y": 213.67
        },
        "term:M1 money supply": {
          "x": 845.32,
          "y": 421.35
        },
        "term:currency in circulation": {
          "x": 1025.03,
          "y": 428.05
        },
        "term:demand deposit": {
          "x": 1155.75,
          "y": 534.44
        },
        "term:savings deposit": {
          "x": 1073.14,
          "y": 651.5
        },
        "term:M2 money supply": {
          "x": 720.33,
          "y": 594.88
        },
        "term:money market fund": {
          "x": 973.12,
          "y": 767.05
        },
        "term:certificate of deposit": {
          "x": 798.17,
          "y": 768
        },
        "term:bank balance sheet": {
          "x": 470.76,
          "y": 768
        },
        "term:required reserves": {
          "x": 223.43,
          "y": 768
        },
        "term:excess reserves": {
          "x": 477.62,
          "y": 538.26
        },
        "term:money multiplier": {
          "x": 172.73,
          "y": 620.63
        },
        "term:Federal Reserve": {
          "x": 91.21,
          "y": 477.61
        },
        "term:monetary policy": {
          "x": 512.69,
          "y": 379.19
        },
        "term:reserve requirement": {
          "x": 148.98,
          "y": 329.33
        },
        "term:open market operations": {
          "x": 259.61,
          "y": 472.78
        },
        "term:discount rate": {
          "x": 60.95,
          "y": 206.41
        },
        "term:federal funds rate": {
          "x": 194.44,
          "y": 143.99
        },
        "term:quantitative easing": {
          "x": 329.13,
          "y": 42.66
        },
        "term:liquidity": {
          "x": 726.67,
          "y": 467.43
        },
        "term:reserves": {
          "x": 402.52,
          "y": 439.34
        },
        "term:money supply": {
          "x": 608.89,
          "y": 476.7
        },
        "cluster:0": {
          "x": 583.1,
          "y": 230.86
        },
        "cluster:1": {
          "x": 914.97,
          "y": 271.52
        },
        "cluster:2": {
          "x": 901.57,
          "y": 593.34
        },
        "cluster:3": {
          "x": 345.33,
          "y": 642.79
        },
        "cluster:4": {
          "x": 348.62,
          "y": 276.32
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-21T06:46:17.155Z"
    }
  },
  "board": {
    "sizeFactor": 1.2,
    "source": "author",
    "savedAt": "2026-10-23T12:46:56.524Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
