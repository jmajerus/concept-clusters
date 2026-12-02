// Generated from content/puzzles/pharmacokinetics-adme.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "pharmacokinetics-adme",
  "title": "Pharmacokinetics: how the body handles a drug",
  "category": "pharmacology",
  "info": {
    "text": "A dose only matters for the concentration it produces, and for how long. Absorption, distribution, and elimination set that concentration over time, and a dosing regimen is built from a handful of numbers that describe them.",
    "links": [
      {
        "href": "wiki:Pharmacokinetics"
      }
    ],
    "citations": [
      {
        "title": "Basic & Clinical Pharmacology, 16th ed., ch. 3 Pharmacokinetics & Pharmacodynamics: Rational Dosing & the Time Course of Drug Action",
        "author": "Todd W. Vanderah (ed.); chapter by Nicholas H. G. Holford",
        "publisher": "McGraw Hill",
        "year": "2024"
      },
      {
        "title": "Goodman & Gilman's The Pharmacological Basis of Therapeutics, 14th ed., ch. 2 Pharmacokinetics: The Dynamics of Drug Absorption, Distribution, Metabolism, and Elimination",
        "author": "Laurence L. Brunton, Björn C. Knollmann (eds.)",
        "publisher": "McGraw Hill",
        "year": "2023"
      },
      {
        "title": "Rang & Dale's Pharmacology, 10th ed., chapters on drug absorption, distribution, elimination, and pharmacokinetics",
        "author": "James M. Ritter, Rod J. Flower, Graeme Henderson, Yoon Kong Loke, David MacEwan, Emma Robinson, James Fullerton",
        "publisher": "Elsevier",
        "year": "2023"
      }
    ]
  },
  "clusters": [
    {
      "id": "absorption",
      "name": "Absorption",
      "color": "teal",
      "fact": "Absorption carries a drug from where it is given into the circulation. Bioavailability is the fraction of a dose that arrives there unchanged: 100% for an intravenous injection, often much less by mouth because the gut wall and liver remove some on its first pass. Routes such as sublingual bypass that first pass.",
      "terms": [
        "bioavailability",
        "first-pass metabolism",
        "intravenous injection",
        "sublingual route"
      ],
      "seeds": [
        "bioavailability",
        "first-pass metabolism"
      ],
      "termInfo": {
        "bioavailability": {
          "text": "F: the fraction of an administered dose that reaches the systemic circulation unchanged. It enters every oral dosing calculation.",
          "links": [
            {
              "href": "wiki:Bioavailability"
            }
          ]
        },
        "first-pass metabolism": {
          "text": "Removal of an oral drug by enzymes in the gut wall and liver before it reaches the general circulation. Blood from the gut reaches the liver first through the portal vein.",
          "links": [
            {
              "href": "wiki:First pass effect"
            }
          ]
        },
        "intravenous injection": {
          "text": "Delivery straight into a vein: no absorption step, bioavailability 100% by definition, and the reference against which other routes are measured.",
          "links": [
            {
              "href": "wiki:Intravenous therapy"
            }
          ]
        },
        "sublingual route": {
          "text": "Absorption through the lining under the tongue into veins that drain to the heart, not the liver, so the first pass is avoided. Nitroglycerin is given this way.",
          "links": [
            {
              "href": "wiki:Sublingual administration"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Absorption (pharmacology)"
          }
        ]
      }
    },
    {
      "id": "distribution",
      "name": "Distribution",
      "color": "blue",
      "fact": "From the blood a drug spreads into tissues. The volume of distribution relates the amount in the body to the plasma concentration; it is small when a drug stays in plasma, often bound to plasma proteins, and very large when it is taken up into tissue. Barriers such as the blood–brain barrier exclude some drugs, and a drug can move between tissues over time.",
      "terms": [
        "volume of distribution",
        "plasma protein binding",
        "blood–brain barrier",
        "redistribution"
      ],
      "seeds": [
        "volume of distribution",
        "plasma protein binding"
      ],
      "termInfo": {
        "blood–brain barrier": {
          "text": "Tight junctions in brain capillaries, backed by efflux pumps, that keep most polar or ionized drugs out of the central nervous system.",
          "links": [
            {
              "href": "wiki:Blood–brain barrier"
            }
          ]
        },
        "plasma protein binding": {
          "text": "Reversible binding to albumin and other plasma proteins. Only the unbound drug crosses membranes, reaches receptors, or is filtered by the kidney.",
          "links": [
            {
              "href": "wiki:Plasma protein binding"
            }
          ]
        },
        "redistribution": "Movement of a drug from the well-perfused organ it reached first, such as the brain, into muscle and fat. It can end a single dose's effect long before the drug is eliminated.",
        "volume of distribution": {
          "text": "Vd: amount of drug in the body divided by its plasma concentration. An apparent volume, it can far exceed total body water when tissues soak up the drug.",
          "links": [
            {
              "href": "wiki:Volume of distribution"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Distribution (pharmacology)"
          }
        ]
      }
    },
    {
      "id": "elimination",
      "name": "Elimination",
      "color": "amber",
      "fact": "Clearance is the volume of plasma cleared of drug per unit time; total clearance is the sum of what each organ contributes, chiefly the kidney and the liver. For most drugs a constant fraction is removed per unit time (first-order elimination). When the removing enzymes saturate, a constant amount is removed instead (zero-order elimination).",
      "terms": [
        "clearance",
        "renal clearance",
        "hepatic clearance",
        "first-order elimination",
        "zero-order elimination"
      ],
      "seeds": [
        "clearance",
        "renal clearance"
      ],
      "termInfo": {
        "clearance": "CL: the rate of elimination divided by the plasma concentration, expressed as a volume per unit time. Together with the target concentration it sets the maintenance dose.",
        "first-order elimination": {
          "text": "Removal of a constant fraction of the drug per unit time, so the amount removed rises with concentration. Most drugs at therapeutic doses behave this way.",
          "links": [
            {
              "href": "wiki:Elimination rate constant"
            }
          ]
        },
        "hepatic clearance": "The liver's share of clearance, by metabolism and biliary excretion. It depends on liver blood flow and on the activity of the drug-metabolizing enzymes.",
        "renal clearance": "The kidney's share of clearance, by glomerular filtration of unbound drug plus tubular secretion, minus reabsorption. It falls as kidney function declines, so many doses are adjusted to it.",
        "zero-order elimination": {
          "text": "Removal of a constant amount per unit time because the eliminating enzymes are saturated. Ethanol and high doses of phenytoin and aspirin behave this way, and small dose increases can raise levels steeply.",
          "links": [
            {
              "href": "wiki:Michaelis–Menten kinetics"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Clearance (pharmacology)"
          }
        ]
      }
    },
    {
      "id": "dosing",
      "name": "Dosing to a target",
      "color": "magenta",
      "fact": "With repeated doses a drug accumulates until the amount eliminated between doses equals the amount given: steady state. The maintenance dose holds the concentration there; a loading dose reaches it at once. Within each dosing interval the level swings between a peak and a trough.",
      "terms": [
        "steady state",
        "loading dose",
        "maintenance dose",
        "dosing interval",
        "trough concentration"
      ],
      "seeds": [
        "steady state",
        "loading dose"
      ],
      "termInfo": {
        "dosing interval": "The time between doses (τ). The longer it is relative to the half-life, the more the concentration rises and falls between doses.",
        "loading dose": {
          "text": "A larger initial dose that brings the concentration to target immediately: target concentration × volume of distribution, divided by bioavailability for oral dosing.",
          "links": [
            {
              "href": "wiki:Loading dose"
            }
          ]
        },
        "maintenance dose": "The dose that replaces what was eliminated since the last one: target concentration × clearance × dosing interval, divided by bioavailability.",
        "steady state": "The condition in which the rate of drug input equals the rate of elimination, so average concentration stays level. It is reached after about four to five half-lives of regular dosing.",
        "trough concentration": {
          "text": "The lowest level in a dosing interval, just before the next dose; therapeutic drug monitoring usually samples here.",
          "links": [
            {
              "href": "wiki:Trough level"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Therapeutic drug monitoring"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "lipid-solubility",
      "term": "lipid solubility",
      "clusters": [
        0,
        1
      ],
      "fact": "Most drugs cross membranes by passive diffusion through lipid, so lipid solubility governs both how well a drug is absorbed through the gut wall and how widely it spreads, into the brain and into fat. Ionized and highly polar drugs are absorbed poorly and stay largely in the blood and extracellular fluid.",
      "info": {
        "text": "A drug's ionization, and so its lipid solubility, depends on its pKa and the pH around it.",
        "links": [
          {
            "href": "wiki:Lipophilicity"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "bioavailability",
        "blood–brain barrier"
      ],
      "direction": {
        "kind": "outward"
      }
    },
    {
      "id": "area-under-the-curve",
      "term": "area under the curve",
      "clusters": [
        0,
        2
      ],
      "fact": "The area under the plasma concentration–time curve (AUC) measures total exposure to a dose. Comparing the AUC after an oral dose with that after the same intravenous dose gives the bioavailability, and dividing the dose that reached the circulation by the AUC gives the clearance.",
      "info": {
        "text": "AUC is the one measurement both quantities are calculated from.",
        "links": [
          {
            "href": "wiki:Area under the curve (pharmacokinetics)"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "bioavailability",
        "clearance"
      ],
      "direction": {
        "kind": "outward"
      }
    },
    {
      "id": "half-life",
      "term": "half-life",
      "clusters": [
        1,
        2,
        3
      ],
      "fact": "In first-order elimination the half-life is fixed by two quantities: t½ = 0.693 × volume of distribution ÷ clearance. A drug spread widely through the tissues or cleared slowly lingers. Half-life in turn sets the time course of dosing: steady state is reached, and a stopped drug is largely gone, after four to five half-lives.",
      "info": {
        "text": "Half-life is derived from distribution and clearance; it is not an independent property of the drug.",
        "links": [
          {
            "href": "wiki:Biological half-life"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "volume of distribution",
        "clearance",
        "steady state"
      ]
    }
  ],
  "lenses": [
    {
      "id": "skip-the-liver",
      "prompt": "Which routes deliver a drug to the general circulation without passing through the liver first?",
      "explanation": "A swallowed drug is carried from the gut to the liver through the portal vein, which is where first-pass metabolism happens.",
      "targets": [
        "intravenous injection",
        "sublingual route"
      ],
      "reasons": {
        "intravenous injection": "The drug enters a vein directly and reaches the heart before any organ removes it.",
        "sublingual route": "Veins under the tongue drain toward the heart, not into the portal vein."
      }
    },
    {
      "id": "lost-on-the-way",
      "prompt": "An oral drug is almost fully absorbed from the gut, yet only a fifth of the dose reaches the systemic circulation. Which concepts describe what happened?",
      "explanation": "Absorption was not the problem here; lipid solubility explains a drug that never crosses the gut wall, not one destroyed after crossing it.",
      "targets": [
        "first-pass metabolism",
        "bioavailability"
      ],
      "reasons": {
        "bioavailability": "The fifth that arrived unchanged is the drug's bioavailability.",
        "first-pass metabolism": "The gut wall and liver removed most of it on the way in."
      }
    },
    {
      "id": "exposure-measure",
      "prompt": "Which single measurement is compared between oral and intravenous doses to find bioavailability?",
      "explanation": "The same AUC, set against the dose that reached the circulation, also gives clearance.",
      "targets": [
        "area under the curve"
      ],
      "reasons": {
        "area under the curve": "Total exposure by mouth divided by total exposure intravenously gives the fraction absorbed unchanged."
      }
    },
    {
      "id": "kept-from-target",
      "prompt": "Which concepts can keep drug that is present in the plasma from reaching its target tissue?",
      "explanation": "High lipid solubility does the opposite, helping a drug cross both barriers.",
      "targets": [
        "plasma protein binding",
        "blood–brain barrier"
      ],
      "reasons": {
        "blood–brain barrier": "It excludes polar and ionized drugs from the brain.",
        "plasma protein binding": "Bound drug cannot leave the capillaries; only the free fraction reaches tissue."
      }
    },
    {
      "id": "thiopental",
      "prompt": "One dose of thiopental induces sleep within a minute and wears off within minutes, though its elimination takes many hours. Which concepts explain both speeds?",
      "explanation": "Repeated doses fill those tissues, and recovery then depends on slow elimination, which is why thiopental is not used for long infusions.",
      "targets": [
        "lipid solubility",
        "redistribution"
      ],
      "reasons": {
        "lipid solubility": "It lets the drug cross into the well-perfused brain almost at once.",
        "redistribution": "The drug then moves from brain into muscle and fat, and brain levels fall long before the body is rid of it."
      }
    },
    {
      "id": "total-clearance",
      "prompt": "Which concepts add together to give a drug's total clearance?",
      "explanation": "Clearances by different organs add, which is why kidney or liver disease lowers total clearance only by that organ's share.",
      "targets": [
        "renal clearance",
        "hepatic clearance"
      ],
      "reasons": {
        "hepatic clearance": "The liver's contribution, by metabolism and biliary excretion.",
        "renal clearance": "The kidney's contribution, by filtration and secretion."
      }
    },
    {
      "id": "constant-fraction",
      "prompt": "Which concepts hold only when a constant fraction of the drug is removed per unit time?",
      "explanation": "Under zero-order elimination the time to halve the concentration grows with the dose, so no single half-life describes the drug. Clearance can still be calculated there, but it falls as concentration rises, so it no longer characterizes the drug either.",
      "targets": [
        "first-order elimination",
        "half-life"
      ],
      "reasons": {
        "first-order elimination": "That is its definition.",
        "half-life": "A fixed half-life exists only when elimination is first-order."
      }
    },
    {
      "id": "saturated",
      "prompt": "Ethanol, and phenytoin at high doses, are removed at a fixed amount per hour once their enzymes saturate. Which concept names that pattern?",
      "explanation": "Because extra drug is not removed any faster, a small increase in dose can raise the level far more than expected.",
      "targets": [
        "zero-order elimination"
      ],
      "reasons": {
        "zero-order elimination": "A constant amount per unit time, whatever the concentration."
      }
    },
    {
      "id": "lingering",
      "prompt": "Which quantity grows when a drug spreads more widely into tissue and shrinks when it is cleared faster?",
      "explanation": "Steady-state concentration depends on clearance alone; volume of distribution changes how long it takes to get there, not where it ends up.",
      "targets": [
        "half-life"
      ],
      "reasons": {
        "half-life": "t½ = 0.693 × volume of distribution ÷ clearance."
      }
    },
    {
      "id": "loading-size",
      "prompt": "Given a target plasma concentration, which quantities set the size of an oral loading dose?",
      "explanation": "Clearance does not enter a loading dose; it governs how much must be given afterward to keep the level there.",
      "targets": [
        "volume of distribution",
        "bioavailability"
      ],
      "reasons": {
        "bioavailability": "Only that fraction of an oral dose arrives, so the dose is divided by it.",
        "volume of distribution": "The loading dose must fill the whole apparent volume to the target."
      }
    },
    {
      "id": "maintenance-size",
      "prompt": "Given a target steady-state concentration, which quantities set the oral dose rate needed to hold it?",
      "explanation": "Volume of distribution does not appear: once the body is filled, holding the level depends only on how fast drug leaves.",
      "targets": [
        "clearance",
        "bioavailability"
      ],
      "reasons": {
        "bioavailability": "An oral dose is divided by the fraction that arrives.",
        "clearance": "The dose rate must replace what clearance removes at that concentration."
      }
    },
    {
      "id": "dont-wait",
      "prompt": "A drug's half-life is several days, but the patient needs its effect now. Which concept avoids the wait?",
      "explanation": "Digoxin and amiodarone are classic examples: on maintenance doses alone they would take days to weeks to reach a useful level.",
      "targets": [
        "loading dose"
      ],
      "reasons": {
        "loading dose": "It fills the volume of distribution to the target at once, instead of waiting four to five half-lives."
      }
    },
    {
      "id": "replace-losses",
      "prompt": "Which dose replaces exactly the drug eliminated since the previous one?",
      "explanation": "If the maintenance dose is right, no loading dose is needed to reach the same level; it only takes four to five half-lives.",
      "targets": [
        "maintenance dose"
      ],
      "reasons": {
        "maintenance dose": "At steady state, what goes in each interval equals what was removed."
      }
    },
    {
      "id": "time-to-plateau",
      "prompt": "After four to five half-lives of regular dosing, which condition has been reached?",
      "explanation": "The same rule works in reverse: after four to five half-lives without doses, most of the drug is gone.",
      "targets": [
        "steady state"
      ],
      "reasons": {
        "steady state": "Input and elimination now balance, so the average level stops rising."
      }
    },
    {
      "id": "swing",
      "prompt": "Which concepts decide how far the concentration rises and falls between doses at steady state?",
      "explanation": "Sustained-release formulations narrow the swing by slowing absorption, which mimics a shorter interval.",
      "targets": [
        "dosing interval",
        "half-life"
      ],
      "reasons": {
        "dosing interval": "The longer the gap, the more drug is eliminated before the next dose.",
        "half-life": "The shorter the half-life, the faster the level falls within each gap."
      }
    },
    {
      "id": "monitoring",
      "prompt": "Therapeutic drug monitoring usually draws blood just before the next dose. Which level is being measured?",
      "explanation": "Steady state must be reached first; a trough drawn earlier underestimates where the level will settle.",
      "targets": [
        "trough concentration"
      ],
      "reasons": {
        "trough concentration": "The lowest point of each interval, and the most reproducible time to sample."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "how-the-kidney-forms-urine",
        "reason": "See the filtration and tubular secretion that make up a drug's renal clearance, including why penicillin was cleared so fast.",
        "via": [
          "renal clearance"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "From dose to concentration",
    "summary": "How absorption, distribution, and elimination turn a dose into a concentration over time, and how those quantities are used to design a dosing regimen.",
    "estimatedMinutes": 7,
    "content": {
      "mediaType": "text/markdown",
      "text": "A drug acts in proportion to its concentration at its target, and a prescriber controls only the dose. Pharmacokinetics is the study of what lies between: how the body takes a drug up, spreads it, and gets rid of it. Its usual summary is ADME, for absorption, distribution, metabolism, and elimination. A few numbers describe each step, and together they make dosing a calculation rather than a guess.\r\n\r\n## Absorption\r\n\r\nA drug given by mouth must cross the gut wall into the blood. Most drugs cross membranes by dissolving through their lipid, so **lipid solubility** largely decides how well that goes; ionized and highly polar molecules cross poorly. Crossing the gut wall is not the end of the journey. Blood from the intestine runs first to the liver through the portal vein, and enzymes in the gut wall and liver can destroy much of a dose before it reaches the rest of the body. That loss is **first-pass metabolism**.\r\n\r\nThe result is summed up as **bioavailability**: the fraction of a dose that reaches the systemic circulation unchanged. An **intravenous injection** has 100% bioavailability by definition and is the yardstick for other routes. Routes that drain away from the portal vein, such as the **sublingual route** under the tongue, avoid the first pass, which is why nitroglycerin is given that way. Bioavailability is measured with the **area under the curve** (AUC) of plasma concentration over time, the drug's total exposure: oral AUC divided by intravenous AUC for the same dose.\r\n\r\n## Distribution\r\n\r\nFrom the blood a drug moves into tissues, and how far it goes is captured by the **volume of distribution**: the amount of drug in the body divided by its plasma concentration. It is an apparent volume. A drug held in the plasma, often by **plasma protein binding** to albumin, has a small one; a drug soaked up by tissues can have an apparent volume of hundreds of liters, far more than the body's water. Only the unbound fraction leaves the capillaries, reaches receptors, or is filtered by the kidney.\r\n\r\nSome tissues are guarded. The **blood–brain barrier**, made of tightly joined capillary cells and efflux pumps, keeps most polar drugs out of the brain, while lipid-soluble ones cross readily. Distribution also changes over time. A lipid-soluble anesthetic such as thiopental reaches the brain within seconds because the brain receives a large share of the blood flow, then moves on into muscle and fat. That **redistribution** ends the effect of a single dose within minutes, long before the body has eliminated the drug.\r\n\r\n## Elimination\r\n\r\nElimination is measured by **clearance**: the volume of plasma from which the drug is completely removed per unit time. Clearances by different organs add. **Renal clearance** comes from glomerular filtration of unbound drug and from tubular secretion; **hepatic clearance** from metabolism and excretion into bile. Kidney failure lowers clearance by the kidney's share, which is why many drugs are dosed by kidney function. The same AUC that measures bioavailability gives clearance too: dose reaching the circulation divided by AUC.\r\n\r\nFor most drugs a constant fraction is removed per unit time, **first-order elimination**. If the eliminating enzymes become saturated, a constant amount is removed instead, **zero-order elimination**. Ethanol behaves this way, as do phenytoin and aspirin at high doses, and for such drugs a small increase in dose can raise the level dangerously.\r\n\r\n## Half-life and dosing\r\n\r\nThe **half-life** is the time for the concentration to fall by half. It follows from distribution and clearance together, t½ = 0.693 × volume of distribution ÷ clearance: a drug spread widely into tissue, or cleared slowly, lingers. Half-life sets the clock for dosing. With regular doses a drug accumulates until what is eliminated between doses equals what is given; this **steady state** takes about four to five half-lives to reach, and the same time to wash out after the drug is stopped.\r\n\r\nTwo doses do two jobs. The **maintenance dose** replaces what was eliminated: target concentration × clearance × **dosing interval**, divided by bioavailability for an oral drug. When a drug with a long half-life is needed quickly, a **loading dose** fills the volume of distribution at once: target concentration × volume of distribution, again divided by bioavailability. Within each interval the level rises after a dose and falls toward a **trough concentration** just before the next. The longer the interval relative to the half-life, the wider that swing, and the trough is where therapeutic drug monitoring usually samples."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Opus 5.5)",
        "model": "Claude Opus 5.5",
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
      "puzzleId": "pharmacokinetics-adme",
      "puzzleRevision": "fnv1a32:fddb7b48",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:bioavailability": {
          "x": 547.58,
          "y": 462.44,
          "pinned": false
        },
        "term:first-pass metabolism": {
          "x": 437.59,
          "y": 596.5,
          "pinned": false
        },
        "term:intravenous injection": {
          "x": 269.99,
          "y": 530.1,
          "pinned": false
        },
        "term:sublingual route": {
          "x": 404.51,
          "y": 435.33,
          "pinned": false
        },
        "term:volume of distribution": {
          "x": 686.38,
          "y": 374.07,
          "pinned": false
        },
        "term:plasma protein binding": {
          "x": 868.7,
          "y": 334.54,
          "pinned": false
        },
        "term:blood–brain barrier": {
          "x": 749.39,
          "y": 539.61,
          "pinned": false
        },
        "term:redistribution": {
          "x": 893.9,
          "y": 493.88,
          "pinned": false
        },
        "term:clearance": {
          "x": 530.02,
          "y": 172.52,
          "pinned": false
        },
        "term:renal clearance": {
          "x": 407.18,
          "y": 186.22,
          "pinned": false
        },
        "term:hepatic clearance": {
          "x": 260,
          "y": 136.23,
          "pinned": false
        },
        "term:first-order elimination": {
          "x": 291.28,
          "y": 307.39,
          "pinned": false
        },
        "term:zero-order elimination": {
          "x": 387.77,
          "y": 23,
          "pinned": false
        },
        "term:steady state": {
          "x": 634.79,
          "y": 127.18,
          "pinned": false
        },
        "term:loading dose": {
          "x": 701.19,
          "y": 23,
          "pinned": false
        },
        "term:maintenance dose": {
          "x": 836.99,
          "y": 33.34,
          "pinned": false
        },
        "term:dosing interval": {
          "x": 552.31,
          "y": 23,
          "pinned": false
        },
        "term:trough concentration": {
          "x": 773.25,
          "y": 181.61,
          "pinned": false
        },
        "term:lipid solubility": {
          "x": 602.12,
          "y": 597,
          "pinned": false
        },
        "term:area under the curve": {
          "x": 505.97,
          "y": 309.8,
          "pinned": false
        },
        "term:half-life": {
          "x": 627.17,
          "y": 241.03,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4299.32,
        "score": 4299.318753233382
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T15:36:28.942Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "pharmacokinetics-adme",
      "puzzleRevision": "fnv1a32:fddb7b48",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 822.22,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 169.87,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 466.13,
          "pinned": false
        },
        "cluster:3": {
          "x": 137.78,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:lipid solubility": {
          "x": 621.26,
          "y": 316,
          "pinned": false
        },
        "term:area under the curve": {
          "x": 724.65,
          "y": 465.6,
          "pinned": false
        },
        "term:half-life": {
          "x": 365.93,
          "y": 318,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "bioavailability",
          "first-pass metabolism",
          "intravenous injection",
          "sublingual route"
        ],
        "cluster:1": [
          "volume of distribution",
          "plasma protein binding",
          "blood–brain barrier",
          "redistribution"
        ],
        "cluster:2": [
          "clearance",
          "renal clearance",
          "hepatic clearance",
          "first-order elimination",
          "zero-order elimination"
        ],
        "cluster:3": [
          "steady state",
          "loading dose",
          "maintenance dose",
          "dosing interval",
          "trough concentration"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "sublingual route",
          "first-pass metabolism",
          "intravenous injection",
          "bioavailability"
        ],
        "cluster:1": [
          "blood–brain barrier",
          "plasma protein binding",
          "volume of distribution",
          "redistribution"
        ],
        "cluster:2": [
          "clearance",
          "hepatic clearance",
          "first-order elimination",
          "zero-order elimination",
          "renal clearance"
        ],
        "cluster:3": [
          "loading dose",
          "dosing interval",
          "trough concentration",
          "maintenance dose",
          "steady state"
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
        "totalLength": 1131.8278428247118
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T15:36:28.967Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "pharmacokinetics-adme",
      "puzzleRevision": "fnv1a32:fddb7b48",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:bioavailability": {
          "x": 593.86,
          "y": 331.71
        },
        "term:first-pass metabolism": {
          "x": 814.52,
          "y": 185.22
        },
        "term:intravenous injection": {
          "x": 873.85,
          "y": 359.57
        },
        "term:sublingual route": {
          "x": 827.2,
          "y": 521.5
        },
        "term:volume of distribution": {
          "x": 343.26,
          "y": 432.54
        },
        "term:plasma protein binding": {
          "x": 648.03,
          "y": 598
        },
        "term:blood–brain barrier": {
          "x": 520.31,
          "y": 470.67
        },
        "term:redistribution": {
          "x": 316.36,
          "y": 595.78
        },
        "term:clearance": {
          "x": 502.69,
          "y": 236.88
        },
        "term:renal clearance": {
          "x": 293.69,
          "y": 161.3
        },
        "term:hepatic clearance": {
          "x": 350.85,
          "y": 22
        },
        "term:first-order elimination": {
          "x": 528.78,
          "y": 22
        },
        "term:zero-order elimination": {
          "x": 728.28,
          "y": 22
        },
        "term:steady state": {
          "x": 368.85,
          "y": 275.68
        },
        "term:loading dose": {
          "x": 204.61,
          "y": 510.21
        },
        "term:maintenance dose": {
          "x": 107.46,
          "y": 409.21
        },
        "term:dosing interval": {
          "x": 68.43,
          "y": 264.72
        },
        "term:trough concentration": {
          "x": 137.56,
          "y": 117.93
        },
        "term:lipid solubility": {
          "x": 700.75,
          "y": 435.72
        },
        "term:area under the curve": {
          "x": 633.41,
          "y": 176.51
        },
        "term:half-life": {
          "x": 466.86,
          "y": 341.65
        },
        "cluster:0": {
          "x": 721.38,
          "y": 303.29
        },
        "cluster:1": {
          "x": 450.08,
          "y": 598
        },
        "cluster:2": {
          "x": 431.27,
          "y": 146.75
        },
        "cluster:3": {
          "x": 223.95,
          "y": 300.8
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-23T15:36:28.993Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-10-24T02:58:26.509Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
