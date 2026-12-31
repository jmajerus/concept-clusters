// Generated from content/puzzles/why-leaving-isnt-free.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "why-leaving-isnt-free",
  "title": "Why leaving isn't free",
  "category": "economics",
  "categories": [
    "economics",
    "sociology"
  ],
  "subcategories": {
    "economics": "microeconomics",
    "sociology": "social-stratification"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Alan Manning's challenge to the textbook assumption that workers can leave a job instantly and for nothing -- and what an employer can get away with once leaving actually costs something.",
    "citations": [
      {
        "title": "Monopsony in Motion: Imperfect Competition in Labor Markets",
        "author": "Alan Manning",
        "publisher": "Princeton University Press",
        "year": "2003"
      },
      {
        "title": "New Market Power Models and Sex Differences in Pay",
        "author": "Michael R. Ransom and Ronald L. Oaxaca",
        "year": "2010"
      },
      {
        "title": "Private Government: How Employers Rule Our Lives (and Why We Don't Talk about It)",
        "author": "Anderson, Elizabeth",
        "publisher": "Princeton University Press",
        "year": "2017",
        "pages": "chap. 2"
      },
      {
        "title": "Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania",
        "author": "Card, David, and Alan B. Krueger",
        "publisher": "American Economic Review, 84(4)",
        "year": "1994",
        "pages": "pp. 772-793"
      },
      {
        "title": "Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania: Comment",
        "author": "Neumark, David, and William Wascher",
        "publisher": "American Economic Review, 90(5)",
        "year": "2000",
        "pages": "pp. 1362-1396"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-friction",
      "name": "Why leaving isn't free",
      "color": "teal",
      "fact": "The textbook model of a labor market assumes any worker paid less than they could earn elsewhere quits immediately. Manning's book is built on noticing how rarely that happens. Finding a comparable job, confirming it actually pays more, and absorbing the disruption of a move all take time and carry risk -- and until all of that is done, the wage cut that should have triggered an exodus mostly does not.",
      "terms": [
        "search frictions",
        "mobility costs",
        "imperfect information"
      ],
      "seeds": [
        "search frictions",
        "mobility costs"
      ],
      "termInfo": {
        "imperfect information": "Not knowing, with any confidence, what else is actually on offer -- what other employers pay, or whether a posted wage would survive the interview.",
        "mobility costs": "What a move itself costs beyond the job search -- relocating, retraining, disrupting a household built around the current arrangement.",
        "search frictions": "The time and effort required just to find out whether a better job exists, before any question of taking it arises."
      },
      "info": "What actually stands between a worker and a better-paying job elsewhere -- the costs the textbook model assumes away."
    },
    {
      "id": "cluster-room",
      "name": "The room this buys an employer",
      "color": "blue",
      "fact": "Every one of these frictions translates into something an employer can measure, whether or not any employer sits down to calculate it. Labor economists measure it through the elasticity of the labor supply a firm faces: the lower that elasticity, the wider the gap between what workers produce and what they are paid. In the simplest model, a firm facing an elasticity of 4 pays 80 cents for every dollar a worker's labor earns it; at 1.5, it pays 60 cents.",
      "terms": [
        "labor supply elasticity",
        "wage markdown",
        "employer concentration"
      ],
      "seeds": [
        "labor supply elasticity",
        "wage markdown"
      ],
      "termInfo": {
        "employer concentration": "How few employers a worker is realistically choosing among in their own local labor market -- the more concentrated, the wider the room to underpay.",
        "labor supply elasticity": "How sharply a firm's workforce shrinks in response to a wage cut. A market with true competition has a very high number here; Manning's evidence puts most real labor markets far below it.",
        "wage markdown": {
          "text": "The gap between what a worker is paid and what they actually produce, directly attributable to how costly leaving is. The less elastic the labor supply a firm faces, the larger it gets."
        }
      },
      "info": "What the friction is worth to an employer, measured directly rather than assumed away."
    },
    {
      "id": "cluster-instances",
      "name": "Where it lands hardest",
      "color": "amber",
      "fact": "Monopsony is not a uniform tax applied equally to everyone. It concentrates wherever mobility is hardest and alternatives are fewest -- occupations tied to a handful of local employers, workers whose other commitments narrow how far they can realistically move. The same mechanism, measured in different populations, keeps landing on the people who were already least able to walk away.",
      "terms": [
        "gender wage gap",
        "thin markets",
        "quit elasticity"
      ],
      "seeds": [
        "gender wage gap",
        "thin markets"
      ],
      "termInfo": {
        "gender wage gap": "Part of the gap tracks directly to measured differences in labor supply elasticity -- not a difference in ambition, but in how costly a move actually is.",
        "quit elasticity": "How sensitive the quit rate is to a change in wages, used to infer the labor supply elasticity a firm actually faces -- the empirical fingerprint monopsony leaves behind.",
        "thin markets": "Occupations studied precisely because so few employers exist locally -- nurses, teachers, a single mill town's one real employer -- where the room to underpay shows up largest and most measurably."
      },
      "info": "Where the theory shows up hardest in the data, and on whom."
    },
    {
      "id": "cluster-textbook",
      "name": "What the textbook gets wrong",
      "color": "magenta",
      "fact": "Manning opens his book with a simple provocation: what happens if an employer cuts wages by one cent? The standard competitive model has an answer, and Manning argues it is wrong often enough to matter. Once monopsony is taken seriously, several results the textbook treats as settled come out differently -- most consequentially, what a minimum wage actually does to employment.",
      "terms": [
        "the competitive benchmark",
        "the minimum-wage puzzle",
        "the one-cent question"
      ],
      "seeds": [
        "the competitive benchmark",
        "the minimum-wage puzzle"
      ],
      "termInfo": {
        "the competitive benchmark": "The textbook assumption Manning built his book against: that workers can move instantly and costlessly, so any employer paying below the market wage loses its entire workforce at once.",
        "the minimum-wage puzzle": "The finding, repeated across real minimum-wage increases, that employment often does not fall the way the competitive model predicts -- because the wage it is raising was already marked down.",
        "the one-cent question": "Manning's opening thought experiment: if an employer cut every wage by one cent, how many workers would actually leave? The real answer -- not many, not immediately -- is the whole book in miniature."
      },
      "info": "What changes, against the textbook model, once frictions and the room they create are taken seriously."
    }
  ],
  "bridges": [
    {
      "id": "bridge-why-the-curve-slopes-up",
      "term": "why the curve slopes up",
      "clusters": [
        0,
        1
      ],
      "fact": "If workers could move to a better-paying job instantly and for nothing, a firm's labor supply would be a flat line at the market wage -- cut it by a cent and the building empties. Manning's point is that the line is never flat, because frictions tilt it upward: the harder it is to leave, the more a firm can underpay before it loses anyone at all. The friction is not a side detail. It is where the employer's leverage actually comes from.",
      "info": "How the cost of leaving translates directly into how far below the competitive wage an employer can pay and still keep the workforce.",
      "relationKind": "dynamic",
      "idealTerms": [
        "search frictions",
        "labor supply elasticity"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "bridge-uneven-friction",
      "term": "the uneven cost of leaving",
      "clusters": [
        0,
        2
      ],
      "fact": "The friction that makes leaving costly is not distributed evenly. Ransom and Oaxaca's study of a grocery chain found firm-level labor supply elasticities of roughly 2.7 for men and 1.5 for women -- women's job changes are constrained more tightly, often by geography, caregiving, or a dual-career household's other commitments. A lower elasticity is not a preference. It is a larger markdown, paid specifically because leaving costs more.",
      "info": "The finding that mobility costs fall unevenly across groups, and that the resulting gap in labor supply elasticity tracks a real and persistent wage gap.",
      "relationKind": "dynamic",
      "idealTerms": [
        "mobility costs",
        "gender wage gap"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "bridge-raising-the-floor",
      "term": "raising the floor",
      "clusters": [
        1,
        3
      ],
      "fact": "If a wage is already sitting below what the worker actually produces -- marked down by exactly as much as the friction allows -- then a minimum wage set between the marked-down wage and the true competitive one does not price anyone out of a job. It simply claws back part of what the friction let the employer keep. That, Manning argues, is the standard model's blind spot: it has no room for a wage that was too low to begin with.",
      "info": "Why a wage floor set inside the markdown can raise pay without costing jobs, against the textbook prediction that any floor above the market wage destroys employment.",
      "relationKind": "contrast",
      "idealTerms": [
        "wage markdown",
        "the minimum-wage puzzle"
      ]
    }
  ],
  "lenses": [
    {
      "id": "conditions-not-choices",
      "prompt": "Which of these describe a condition a worker faces, rather than something an employer does in response to it?",
      "explanation": "These describe the situation a worker is already in, not a decision anyone made. Nobody chooses to face search frictions the way they might choose to accept a job. Wage markdown is the excluded case, and the distinction is the whole argument of the book: the markdown is what an employer does with the room these conditions create. It is downstream of the friction, not the friction itself.",
      "targets": [
        "search frictions",
        "mobility costs",
        "imperfect information",
        "thin markets"
      ],
      "reasons": {
        "imperfect information": "What a worker doesn't know, not a decision made by anyone.",
        "mobility costs": "The price of moving exists whether or not anyone ever tries to exploit it.",
        "search frictions": "The friction itself, before any employer has done anything with it.",
        "thin markets": "A fact about the local market's structure, not a choice made within it."
      }
    },
    {
      "id": "the-fingerprint",
      "prompt": "Which of these are how monopsony power actually gets detected, rather than the power itself?",
      "explanation": "Monopsony power is not directly visible -- nobody can watch an employer decide how much room they have. These are the ways economists actually detect it: a measured elasticity, a quit rate's sensitivity to pay, a thought experiment about what a one-cent cut would reveal. Wage markdown is the excluded case: it is the thing being inferred from these measurements, not one of the instruments doing the inferring.",
      "targets": [
        "labor supply elasticity",
        "quit elasticity",
        "the one-cent question"
      ],
      "reasons": {
        "labor supply elasticity": "The core measurement: how sharply a workforce shrinks when the wage falls.",
        "quit elasticity": "A proxy that lets the labor supply elasticity be inferred from data on who actually quits.",
        "the one-cent question": "The thought experiment that makes the whole diagnostic vivid: watch what a trivial cut actually does."
      }
    },
    {
      "id": "real-cases",
      "prompt": "Which of these are specific, real-world instances where the theory showed up in the data, rather than the theory itself?",
      "explanation": "Some of this is theory; some of it is what happened when someone actually looked. These are the places researchers found the theory's fingerprints in real data -- a measured pay gap, a study of nurses or teachers in thin local markets, employment figures after an actual minimum-wage increase. Labor supply elasticity is the excluded case: it is the instrument used to find these cases, not itself a case that was found.",
      "targets": [
        "gender wage gap",
        "thin markets",
        "the minimum-wage puzzle"
      ],
      "reasons": {
        "gender wage gap": "A measured, persistent gap that tracks directly to differences in labor supply elasticity.",
        "the minimum-wage puzzle": "Employment figures, after real minimum-wage increases, that the competitive model cannot explain.",
        "thin markets": "Nurses, teachers, and single-employer towns -- the specific occupations researchers studied because the theory should show up largest there."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What it costs to walk away",
    "summary": "Alan Manning's argument that labor markets are full of friction: because leaving a job takes time, money, and risk, he argues, employers can pay less than workers produce, most of all where alternatives are few, and that changes what a minimum wage does. Economists still debate how far the argument reaches.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "::: {.epigraph}\nThis is like saying that Mussolini was not a dictator, because Italians could emigrate.\n\n— Elizabeth Anderson, *Private Government*\n:::\n\nThe standard textbook model of a labor market rests on one assumption: a worker paid less than they could earn elsewhere leaves, at once. The economist Alan Manning built *Monopsony in Motion* (2003) on how rarely that happens, and on what he thinks follows when it doesn't. What follows here sets out his argument as he makes it. Labor economists still disagree about how much of the real labor market it describes.\n\n## The one-cent question\n\nManning starts from a thought experiment, **the one-cent question**: if an employer cut every wage by one cent, how many workers would quit? In **the competitive benchmark**, the model much of labor economics was built on, the answer is all of them. Workers in that model move instantly and at no cost, so an employer paying even slightly below the market wage loses its whole workforce. Manning's answer is that almost nobody would leave, and certainly not that afternoon. Most of his book follows from taking that answer seriously.\n\n## Why leaving costs something\n\nManning points to several kinds of friction that hold people in place. **Search frictions** are the time and effort it takes just to learn whether a better job exists. **Imperfect information** means not knowing with any confidence what other employers really pay, or whether an advertised wage will survive the interview. **Mobility costs** are what the move itself costs: relocating, retraining, rearranging a household built around the current job. Until all of that is settled, he argues, a pay cut that ought to empty the building mostly doesn't.\n\n## The room this gives an employer\n\nIn Manning's account, each of those frictions becomes leverage. In the competitive model a firm faces a flat supply of labor at the market wage. Friction, he argues, tilts that line upward: the harder it is to leave, the further a firm can cut pay before anyone goes. That is **why the curve slopes up**, and on his view it is where an employer's power over wages comes from.\n\nThe slope can be estimated. **Labor supply elasticity** is how sharply a firm's workforce shrinks when it cuts pay. Under perfect competition it would be effectively infinite; the estimates Manning reviews put real firms well below that. The lower the number, the larger the **wage markdown**, the gap between what a worker's labor brings in and what the worker is paid. In the simplest version of the model, a firm facing an elasticity of 4 pays 80 cents for every dollar a worker's labor earns it; at an elasticity of 1.5, it pays 60 cents. **Employer concentration**, meaning how few employers a worker can realistically choose among nearby, widens the room further.\n\n::: {.note .definition}\n**Monopsony** is monopoly's mirror image: market power held by a buyer instead of a seller. In labor markets the buyers are employers. Manning uses the word for any employer with some power to set wages, and his claim is that it doesn't take a company town: friction alone gives ordinary employers some of that power.\n:::\n\n## Where it lands hardest\n\nOn this account the markdown is uneven. It should run largest in **thin markets**, occupations with few employers within reach, such as hospital nursing, school teaching, or the one real employer in a mill town. Researchers look for it through **quit elasticity**, how much the quit rate moves when the wage changes, from which the labor supply elasticity a firm faces can be inferred.\n\n**The uneven cost of leaving** has been studied most closely between men and women. Studying a chain of grocery stores in the southwestern United States, Michael Ransom and Ronald Oaxaca estimated a labor supply elasticity of about 2.7 for men and about 1.5 for women. A firm facing a less elastic supply from one group can pay that group less, and the pay gap the model predicts from those numbers comes close to the one observed in that chain. The study measured the difference; the usual explanation offered for it is that women's job moves are more tightly constrained, by commuting distance, caregiving, or a partner's career. If that is right, the group for whom leaving costs more is paid less for it, and part of the **gender wage gap** is a markdown.\n\n## Where Manning parts from the textbook\n\nManning doesn't treat the competitive model as a straw man. It is the model most economics students meet first, and he takes its predictions seriously enough to test them. The clearest concerns the minimum wage. In the competitive model every worker is already paid what their labor brings in, so a legal floor above that wage can only price some of them out: employers hire fewer people, and the low-paid workers the law meant to help lose jobs or hours.\n\nManning argues that monopsony changes this. In his model, an employer facing an upward-sloping supply curve has a reason to hire fewer people than it could use. Each extra hire means offering a higher wage, and in practice paying it to everyone already doing the same job, so the employer stops short, holding both pay and headcount below what a competitive market would set. A legal floor removes the reason to hold back. If the employer must pay the higher wage anyway, hiring fewer people no longer saves it anything, and in the model employment can rise instead of fall. **Raising the floor**, on this view, recovers part of what friction let the employer keep.\n\nThis is how Manning accounts for **the minimum-wage puzzle**. In the early 1990s David Card and Alan Krueger compared fast-food restaurants in New Jersey, which raised its minimum wage, with restaurants across the border in Pennsylvania, which didn't, and found that employment in New Jersey did not fall relative to Pennsylvania. The result was fiercely contested: David Neumark and William Wascher, working from different data, found the job losses the standard model predicts. Economists still disagree about how large the employment effects of minimum wages are, and about how much of the low-wage labor market monopsony describes. What Manning offered was a model in which Card and Krueger's finding would be expected rather than anomalous. It does not settle the empirical argument.\n\nManning also sets limits on his own case. In his model a floor helps only up to about the wage a competitive market would pay; set it well above what workers produce, and the job losses the textbook predicts come back. He applies the same reasoning to equal pay laws and to caps on working hours, and asks labor economists to judge such policies with a more open mind than a model in which every intervention is a distortion.\n\n::: {.note .insight}\nManning's point in a sentence: being free to leave is not the same as leaving being free. On his account, the more it costs to walk away, the less that freedom disciplines an employer, and the more of what a worker produces the employer keeps.\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "why-leaving-isnt-free",
      "puzzleRevision": "fnv1a32:afcaf03f",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:search frictions": {
          "x": 257.78,
          "y": 96,
          "pinned": false
        },
        "term:mobility costs": {
          "x": 154.76,
          "y": 23,
          "pinned": false
        },
        "term:imperfect information": {
          "x": 361.56,
          "y": 23,
          "pinned": false
        },
        "term:labor supply elasticity": {
          "x": 233.18,
          "y": 437,
          "pinned": false
        },
        "term:wage markdown": {
          "x": 392.82,
          "y": 401,
          "pinned": false
        },
        "term:employer concentration": {
          "x": 548.7,
          "y": 437,
          "pinned": false
        },
        "term:gender wage gap": {
          "x": 119.82,
          "y": 334.47,
          "pinned": false
        },
        "term:thin markets": {
          "x": 59.8,
          "y": 296.47,
          "pinned": false
        },
        "term:quit elasticity": {
          "x": 69.25,
          "y": 437,
          "pinned": false
        },
        "term:the competitive benchmark": {
          "x": 426.25,
          "y": 150.3,
          "pinned": false
        },
        "term:the minimum-wage puzzle": {
          "x": 545.55,
          "y": 269.67,
          "pinned": false
        },
        "term:the one-cent question": {
          "x": 551.85,
          "y": 23,
          "pinned": false
        },
        "term:why the curve slopes up": {
          "x": 265.03,
          "y": 265.26,
          "pinned": false
        },
        "term:the uneven cost of leaving": {
          "x": 103.9,
          "y": 158.19,
          "pinned": false
        },
        "term:raising the floor": {
          "x": 424.67,
          "y": 334.46,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2671.43,
        "score": 2671.4254201535086
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:10:01.406Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "why-leaving-isnt-free",
      "puzzleRevision": "fnv1a32:afcaf03f",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 158.77,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 477.23,
          "pinned": false
        },
        "cluster:2": {
          "x": 808.25,
          "y": 318,
          "pinned": false
        },
        "cluster:3": {
          "x": 151.75,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:why the curve slopes up": {
          "x": 480,
          "y": 318,
          "pinned": false
        },
        "term:the uneven cost of leaving": {
          "x": 717.67,
          "y": 164.85,
          "pinned": false
        },
        "term:raising the floor": {
          "x": 242.33,
          "y": 471.15,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "search frictions",
          "mobility costs",
          "imperfect information"
        ],
        "cluster:1": [
          "labor supply elasticity",
          "wage markdown",
          "employer concentration"
        ],
        "cluster:2": [
          "gender wage gap",
          "thin markets",
          "quit elasticity"
        ],
        "cluster:3": [
          "the competitive benchmark",
          "the minimum-wage puzzle",
          "the one-cent question"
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
        "totalLength": 398.66358802917426
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:10:05.144Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "why-leaving-isnt-free",
      "puzzleRevision": "fnv1a32:afcaf03f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:search frictions": {
          "x": 653.11,
          "y": 453.08
        },
        "term:mobility costs": {
          "x": 682.86,
          "y": 215.99
        },
        "term:imperfect information": {
          "x": 873.85,
          "y": 195.14
        },
        "term:labor supply elasticity": {
          "x": 370.33,
          "y": 226.75
        },
        "term:wage markdown": {
          "x": 243.3,
          "y": 337.57
        },
        "term:employer concentration": {
          "x": 89.3,
          "y": 370.72
        },
        "term:gender wage gap": {
          "x": 524.14,
          "y": 148.55
        },
        "term:thin markets": {
          "x": 247.8,
          "y": 22
        },
        "term:quit elasticity": {
          "x": 570.56,
          "y": 22
        },
        "term:the competitive benchmark": {
          "x": 755.79,
          "y": 598
        },
        "term:the minimum-wage puzzle": {
          "x": 382.91,
          "y": 423.83
        },
        "term:the one-cent question": {
          "x": 328.92,
          "y": 598
        },
        "term:why the curve slopes up": {
          "x": 548.4,
          "y": 317.14
        },
        "term:the uneven cost of leaving": {
          "x": 747.69,
          "y": 43.11
        },
        "term:raising the floor": {
          "x": 214.42,
          "y": 480.88
        },
        "cluster:0": {
          "x": 798.76,
          "y": 365.1
        },
        "cluster:1": {
          "x": 158.5,
          "y": 170.2
        },
        "cluster:2": {
          "x": 403.75,
          "y": 34.05
        },
        "cluster:3": {
          "x": 534.3,
          "y": 598
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:10:08.115Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:09:58.431Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
