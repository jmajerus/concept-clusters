// Generated from content/puzzles/drug-metabolism-and-interactions.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "drug-metabolism-and-interactions",
  "title": "Drug metabolism and interactions",
  "category": "pharmacology",
  "info": {
    "text": "The liver turns fat-soluble drugs into forms the kidney and bile can remove. The enzymes that do it vary from person to person and can be switched up or down by other drugs, which explains a large share of drug interactions and of unexpected responses.",
    "links": [
      {
        "href": "wiki:Drug interaction"
      }
    ],
    "citations": [
      {
        "title": "Basic & Clinical Pharmacology, 16th ed., ch. 4 Drug Biotransformation and ch. 5 Pharmacogenomics",
        "author": "Todd W. Vanderah (ed.)",
        "publisher": "McGraw Hill",
        "year": "2024"
      },
      {
        "title": "Goodman & Gilman's The Pharmacological Basis of Therapeutics, 14th ed., chapters on drug metabolism and pharmacogenetics",
        "author": "Laurence L. Brunton, Björn C. Knollmann (eds.)",
        "publisher": "McGraw Hill",
        "year": "2023"
      },
      {
        "title": "Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2D6, OPRM1, and COMT Genotypes and Select Opioid Therapy",
        "author": "Kristine R. Crews et al.",
        "publisher": "Clinical Pharmacology & Therapeutics 110(4)",
        "year": "2021",
        "pages": "888–896",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8249478/"
      },
      {
        "title": "Drug Development and Drug Interactions: Table of Substrates, Inhibitors and Inducers",
        "publisher": "U.S. Food and Drug Administration",
        "url": "https://www.fda.gov/drugs/drug-interactions-labeling/healthcare-professionals-fdas-examples-drugs-interact-cyp-enzymes-and-transporter-systems"
      }
    ]
  },
  "clusters": [
    {
      "id": "phase-one",
      "name": "Phase I reactions",
      "color": "teal",
      "fact": "Phase I reactions change the drug molecule itself, chiefly by oxidation and also by hydrolysis, exposing or adding a reactive group. Most oxidations are carried out by the cytochrome P450 enzymes of the liver. The product is usually less active, but a prodrug is inactive until this step converts it.",
      "terms": [
        "cytochrome P450",
        "oxidation",
        "hydrolysis",
        "prodrug"
      ],
      "seeds": [
        "cytochrome P450",
        "oxidation"
      ],
      "termInfo": {
        "cytochrome P450": {
          "text": "A large family of heme enzymes in the endoplasmic reticulum, mostly in liver and gut wall, that oxidize drugs using oxygen and NADPH. Individual enzymes are named like CYP3A4 or CYP2D6.",
          "links": [
            {
              "href": "wiki:Cytochrome P450"
            }
          ]
        },
        "hydrolysis": {
          "text": "Splitting an ester or amide bond with water, by esterases and amidases. It inactivates drugs such as succinylcholine and activates prodrugs such as enalapril.",
          "links": [
            {
              "href": "wiki:Hydrolysis"
            }
          ]
        },
        "oxidation": "The commonest phase I reaction, such as adding a hydroxyl group or removing a methyl group, usually by a cytochrome P450 enzyme.",
        "prodrug": {
          "text": "A drug given in inactive form that metabolism converts into the active one. Codeine becomes morphine; clopidogrel and enalapril are other examples.",
          "links": [
            {
              "href": "wiki:Prodrug"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Drug metabolism"
          }
        ]
      }
    },
    {
      "id": "phase-two",
      "name": "Phase II conjugation",
      "color": "blue",
      "fact": "Phase II reactions join the drug or its phase I product to a molecule the body supplies. Glucuronidation is the commonest; sulfation, acetylation, and glutathione conjugation are others. Most conjugates are inactive and more water-soluble, so they leave in urine or bile.",
      "terms": [
        "conjugation",
        "glucuronidation",
        "sulfation",
        "acetylation",
        "glutathione conjugation"
      ],
      "seeds": [
        "conjugation",
        "glucuronidation"
      ],
      "termInfo": {
        "acetylation": "Addition of an acetyl group by N-acetyltransferases. It handles isoniazid, hydralazine, and procainamide, and unlike most conjugations it can make a drug less water-soluble.",
        "conjugation": "Attaching an endogenous group, such as glucuronic acid, sulfate, acetyl, or glutathione, to a drug. The group usually comes from an activated donor molecule the cell makes.",
        "glucuronidation": {
          "text": "Addition of glucuronic acid by UDP-glucuronosyltransferases: the highest-capacity conjugation. Large glucuronides are excreted in bile, and gut bacteria can free the drug again for reabsorption (enterohepatic recirculation).",
          "links": [
            {
              "href": "wiki:Glucuronidation"
            }
          ]
        },
        "glutathione conjugation": {
          "text": "Binding of reactive, electron-hungry molecules to glutathione by glutathione S-transferases, a defense against chemically reactive metabolites.",
          "links": [
            {
              "href": "wiki:Glutathione"
            }
          ]
        },
        "sulfation": {
          "text": "Addition of a sulfate group by sulfotransferases; a high-affinity but low-capacity route that saturates at high doses, as with acetaminophen.",
          "links": [
            {
              "href": "wiki:Sulfotransferase"
            }
          ]
        }
      },
      "info": "Phase II reactions are also called conjugation reactions; their products usually leave the body within hours."
    },
    {
      "id": "interacting-drugs",
      "name": "When drugs change each other's handling",
      "color": "amber",
      "fact": "Many interactions work by changing the enzymes or transporters that handle another drug. An enzyme inhibitor slows that drug's removal within hours. An enzyme inducer, acting through nuclear receptors such as the pregnane X receptor, makes cells produce more enzyme and transporter over one to two weeks. P-glycoprotein, an efflux pump, is inhibited and induced in the same ways.",
      "terms": [
        "enzyme inhibitor",
        "enzyme inducer",
        "pregnane X receptor",
        "P-glycoprotein"
      ],
      "seeds": [
        "enzyme inhibitor",
        "enzyme inducer"
      ],
      "termInfo": {
        "P-glycoprotein": {
          "text": "An ATP-driven efflux pump in the gut wall, kidney tubule, and blood–brain barrier that pushes drugs such as digoxin back out of cells. Inhibiting it raises their levels; inducing it lowers them.",
          "links": [
            {
              "href": "wiki:P-glycoprotein"
            }
          ]
        },
        "enzyme inducer": "A drug that raises the amount of a metabolizing enzyme, speeding the removal of other drugs and lowering their levels. Rifampin, carbamazepine, phenytoin, and St John's wort are strong inducers.",
        "enzyme inhibitor": "A drug that blocks a metabolizing enzyme, so another drug cleared by that enzyme accumulates. Clarithromycin, ketoconazole, and grapefruit juice inhibit CYP3A4. The effect begins as soon as the inhibitor is present.",
        "pregnane X receptor": {
          "text": "PXR, a nuclear receptor in liver and gut that senses foreign chemicals and switches on the genes for CYP3A4, P-glycoprotein, and other handling proteins. Most strong inducers act through it.",
          "links": [
            {
              "href": "wiki:Pregnane X receptor"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Enzyme induction and inhibition"
          }
        ]
      }
    },
    {
      "id": "pharmacogenomics",
      "name": "Inherited differences",
      "color": "magenta",
      "fact": "Common gene variants (polymorphisms) make some people handle a drug far faster or slower than others. Poor metabolizers accumulate drugs their missing enzyme would clear; ultrarapid metabolizers, carrying extra gene copies, clear them quickly. Slow acetylators and people with TPMT deficiency are classic examples of risk at ordinary doses.",
      "terms": [
        "genetic polymorphism",
        "poor metabolizer",
        "ultrarapid metabolizer",
        "slow acetylator",
        "TPMT deficiency"
      ],
      "seeds": [
        "genetic polymorphism",
        "poor metabolizer"
      ],
      "termInfo": {
        "TPMT deficiency": {
          "text": "Inherited low activity of thiopurine methyltransferase, which inactivates azathioprine and mercaptopurine. Standard doses can cause life-threatening marrow suppression, so testing guides dosing.",
          "links": [
            {
              "href": "wiki:Thiopurine methyltransferase"
            }
          ]
        },
        "genetic polymorphism": {
          "text": "A gene variant common enough in a population (conventionally above 1%) to matter for prescribing.",
          "links": [
            {
              "href": "wiki:Polymorphism (biology)"
            }
          ]
        },
        "poor metabolizer": "Someone with two nonfunctional copies of a metabolizing gene. Drugs that enzyme clears build up, while prodrugs it activates do not work.",
        "slow acetylator": {
          "text": "An inherited low activity of N-acetyltransferase 2, common in many populations. Isoniazid and hydralazine accumulate, raising the risk of neuropathy and drug-induced lupus.",
          "links": [
            {
              "href": "wiki:Arylamine N-acetyltransferase"
            }
          ]
        },
        "ultrarapid metabolizer": "Someone with extra functional copies of a gene, usually CYP2D6, who converts drugs unusually fast: ordinary drugs fall short, and prodrugs such as codeine overshoot."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Pharmacogenomics"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "cyp3a4",
      "term": "CYP3A4",
      "clusters": [
        0,
        2
      ],
      "fact": "CYP3A4 carries out the phase I oxidation of roughly half of prescribed drugs, in the liver and in the gut wall. Because so many drugs depend on it, it is the commonest site of metabolic interactions: inhibitors such as clarithromycin or grapefruit juice raise its substrates' levels, and inducers such as rifampin lower them.",
      "info": {
        "text": "Simvastatin, cyclosporine, and many calcium-channel blockers are CYP3A4 substrates.",
        "links": [
          {
            "href": "wiki:CYP3A4"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "cytochrome P450",
        "enzyme inhibitor"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "cyp2d6",
      "term": "CYP2D6",
      "clusters": [
        0,
        3
      ],
      "fact": "CYP2D6 oxidizes about a quarter of drugs, including codeine, tramadol, many antidepressants, and tamoxifen, and its gene is highly polymorphic. The same dose can therefore produce very different levels depending on how many working copies a person carries.",
      "info": {
        "text": "Unlike CYP3A4, CYP2D6 is hardly inducible: its variation is mostly inherited.",
        "links": [
          {
            "href": "wiki:CYP2D6"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "prodrug",
        "ultrarapid metabolizer"
      ],
      "direction": {
        "kind": "undirected"
      }
    },
    {
      "id": "reactive-metabolite",
      "term": "reactive metabolite",
      "clusters": [
        0,
        1
      ],
      "fact": "Phase I oxidation sometimes produces a chemically reactive product. Acetaminophen in overdose saturates its usual conjugations, and more of it is oxidized by cytochrome P450 to NAPQI, which glutathione conjugation normally neutralizes. When glutathione runs out, NAPQI binds liver proteins and kills cells.",
      "info": {
        "text": "The antidote, N-acetylcysteine, replenishes glutathione.",
        "links": [
          {
            "href": "wiki:NAPQI"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "oxidation",
        "glutathione conjugation"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "change-the-molecule",
      "prompt": "Which reactions alter the drug molecule itself rather than attaching something to it?",
      "explanation": "These are the phase I reactions. Conjugation and its forms attach a group the body supplies.",
      "targets": [
        "oxidation",
        "hydrolysis"
      ],
      "reasons": {
        "hydrolysis": "Splits an ester or amide bond with water.",
        "oxidation": "Adds or exposes a reactive group, usually through cytochrome P450."
      }
    },
    {
      "id": "enzyme-family",
      "prompt": "Which concept names the whole enzyme family behind most drug oxidations?",
      "explanation": "CYP3A4 and CYP2D6 are individual members of the family.",
      "targets": [
        "cytochrome P450"
      ],
      "reasons": {
        "cytochrome P450": "Dozens of related heme enzymes, concentrated in the liver and gut wall."
      }
    },
    {
      "id": "attach-a-group",
      "prompt": "Which concept names joining a drug to a molecule the body supplies, such as glucuronic acid?",
      "explanation": "Glucuronidation, sulfation, acetylation, and glutathione conjugation are its particular forms.",
      "targets": [
        "conjugation"
      ],
      "reasons": {
        "conjugation": "The general term for every phase II reaction."
      }
    },
    {
      "id": "acetaminophen-usual",
      "prompt": "At ordinary doses, which conjugations remove most of an acetaminophen dose?",
      "explanation": "Only a small fraction is oxidized to the reactive product at normal doses, and glutathione handles it.",
      "targets": [
        "glucuronidation",
        "sulfation"
      ],
      "reasons": {
        "glucuronidation": "The largest share, through a high-capacity route.",
        "sulfation": "A second large share, until it saturates at high doses."
      }
    },
    {
      "id": "acetaminophen-overdose",
      "prompt": "In acetaminophen overdose, which concepts name the harmful product and the defense that runs out?",
      "explanation": "The saturated sulfation is why more drug reaches the oxidative route, but it is not the injury itself. N-acetylcysteine works by restoring glutathione.",
      "targets": [
        "reactive metabolite",
        "glutathione conjugation"
      ],
      "reasons": {
        "glutathione conjugation": "Normally neutralizes NAPQI until glutathione is used up.",
        "reactive metabolite": "NAPQI, made by cytochrome P450 oxidation, binds liver proteins."
      }
    },
    {
      "id": "codeine-activation",
      "prompt": "Codeine relieves pain mainly after the body converts it to morphine. Which concepts name what codeine is and the enzyme that converts it?",
      "explanation": "The conversion itself is an oxidation, but the question asks for the drug's category and the specific enzyme. Because activation depends on one polymorphic enzyme, codeine's effect varies widely between people.",
      "targets": [
        "prodrug",
        "CYP2D6"
      ],
      "reasons": {
        "CYP2D6": "The enzyme that oxidizes codeine to morphine.",
        "prodrug": "Codeine itself has little activity at opioid receptors."
      }
    },
    {
      "id": "codeine-unsafe",
      "prompt": "Which CYP2D6 phenotypes make a standard codeine dose either ineffective or dangerous?",
      "explanation": "Guidelines advise a different analgesic for both groups; genotype changes the prodrug's balance in opposite directions.",
      "targets": [
        "poor metabolizer",
        "ultrarapid metabolizer"
      ],
      "reasons": {
        "poor metabolizer": "Makes little morphine, so gets little pain relief.",
        "ultrarapid metabolizer": "Makes morphine fast enough to cause respiratory depression; deaths in children led to warnings."
      }
    },
    {
      "id": "isoniazid",
      "prompt": "Isoniazid causes neuropathy more often in patients who inactivate it slowly. Which concepts explain this?",
      "explanation": "Slow acetylators often receive pyridoxine with isoniazid to prevent the neuropathy.",
      "targets": [
        "acetylation",
        "slow acetylator"
      ],
      "reasons": {
        "acetylation": "The conjugation that inactivates isoniazid.",
        "slow acetylator": "An inherited low N-acetyltransferase 2 activity, so the drug accumulates."
      }
    },
    {
      "id": "azathioprine",
      "prompt": "Standard azathioprine doses can severely suppress the bone marrow in patients with which inherited trait?",
      "explanation": "Testing before treatment lets prescribers lower the dose or choose another drug.",
      "targets": [
        "TPMT deficiency"
      ],
      "reasons": {
        "TPMT deficiency": "Without the methyltransferase, active thiopurine metabolites build up in marrow cells."
      }
    },
    {
      "id": "common-variant",
      "prompt": "Which concept names a gene variant common enough in a population to matter for prescribing?",
      "explanation": "Poor and ultrarapid metabolizers, slow acetylators, and TPMT deficiency are each the result of particular polymorphisms.",
      "targets": [
        "genetic polymorphism"
      ],
      "reasons": {
        "genetic polymorphism": "Conventionally a variant carried by more than 1% of a population."
      }
    },
    {
      "id": "fast-interaction",
      "prompt": "Clarithromycin raises simvastatin to toxic levels within days of being started. Which concepts explain it?",
      "explanation": "High statin levels raise the risk of muscle breakdown, so the two are not given together.",
      "targets": [
        "enzyme inhibitor",
        "CYP3A4"
      ],
      "reasons": {
        "CYP3A4": "The enzyme that clears simvastatin.",
        "enzyme inhibitor": "Clarithromycin blocks the enzyme directly, with no need to wait for new protein."
      }
    },
    {
      "id": "slow-interaction",
      "prompt": "Why does rifampin's effect on other drugs build over one to two weeks and fade as slowly after it is stopped?",
      "explanation": "Inhibition starts and stops with the inhibitor's presence; induction depends on making and then degrading enzyme.",
      "targets": [
        "enzyme inducer",
        "pregnane X receptor"
      ],
      "reasons": {
        "enzyme inducer": "It raises the amount of enzyme, which takes new protein synthesis.",
        "pregnane X receptor": "The nuclear receptor rifampin activates to switch on those genes."
      }
    },
    {
      "id": "digoxin-pump",
      "prompt": "Which protein pumps digoxin out of gut and kidney cells, so that blocking it raises digoxin levels?",
      "explanation": "Digoxin is hardly metabolized, so its interactions run through this transporter rather than an enzyme.",
      "targets": [
        "P-glycoprotein"
      ],
      "reasons": {
        "P-glycoprotein": "An efflux pump that limits digoxin's absorption and speeds its excretion."
      }
    },
    {
      "id": "inducer-surprise",
      "prompt": "Adding an enzyme inducer usually weakens other drugs. Which kind of drug can it make stronger instead?",
      "explanation": "The same logic in reverse: an inhibitor of the activating enzyme can make a prodrug fail.",
      "targets": [
        "prodrug"
      ],
      "reasons": {
        "prodrug": "Faster metabolism means faster conversion to the active form."
      }
    },
    {
      "id": "higher-than-expected",
      "prompt": "Which concepts can make a standard dose of a drug cleared by cytochrome P450 reach higher blood levels than expected?",
      "explanation": "One cause is acquired and one inherited, but the result is the same. Slow acetylators and TPMT deficiency raise levels too, but through enzymes outside the cytochrome P450 family.",
      "targets": [
        "enzyme inhibitor",
        "poor metabolizer"
      ],
      "reasons": {
        "enzyme inhibitor": "Another drug blocks the enzyme.",
        "poor metabolizer": "The person inherited little or no working enzyme."
      }
    }
  ],
  "lensMode": "sequential",
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How the body disposes of drugs",
    "summary": "How phase I and phase II reactions prepare drugs for removal, and how other drugs and inherited gene variants change that process.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "Most drugs are fat-soluble enough to cross membranes, which is how they reach their targets. The same property lets them slip back out of the kidney tubule into the blood, so a fat-soluble drug would circulate almost indefinitely. Drug metabolism, mostly in the liver, solves this by turning drugs into more water-soluble products that urine or bile can carry away. It usually works in two steps.\r\n\r\n## Phase I: changing the molecule\r\n\r\nPhase I reactions alter the drug itself. The commonest is **oxidation**, such as adding a hydroxyl group, carried out mainly by the **cytochrome P450** enzymes, a large family of related enzymes in liver cells and the gut wall. A smaller group of drugs, esters and amides, are split by **hydrolysis**. Phase I usually weakens or ends a drug's activity, but not always. A **prodrug** is given in inactive form and depends on metabolism to become active: codeine is converted to morphine, and the blood thinner clopidogrel and the blood-pressure drug enalapril are activated the same way.\r\n\r\nTwo cytochrome P450 enzymes matter more than the rest. **CYP3A4**, in the liver and the gut wall, handles roughly half of prescribed drugs. **CYP2D6** handles about a quarter, including codeine, many antidepressants, and tamoxifen.\r\n\r\n## Phase II: attaching a handle\r\n\r\nPhase II reactions, or **conjugation**, join the drug or its phase I product to a molecule the body supplies. **Glucuronidation**, the addition of glucuronic acid, has the largest capacity. **Sulfation** has high affinity but saturates easily. **Acetylation** handles drugs such as isoniazid. **Glutathione conjugation** neutralizes chemically reactive molecules. The products are usually inactive and water-soluble, ready for excretion.\r\n\r\nAcetaminophen shows how the two phases depend on each other. At normal doses it is mostly glucuronidated and sulfated, and only a little is oxidized to a **reactive metabolite**, NAPQI, which glutathione mops up. In overdose the conjugations saturate, more drug is oxidized, glutathione runs out, and NAPQI destroys liver cells. The antidote, N-acetylcysteine, restores glutathione.\r\n\r\n## When one drug changes another\r\n\r\nBecause many drugs share a few enzymes, one drug can change another's levels. An **enzyme inhibitor** blocks the enzyme directly, so the effect starts within hours: clarithromycin, certain antifungals, and grapefruit juice all inhibit CYP3A4 and can push drugs such as simvastatin to toxic levels. An **enzyme inducer** makes cells produce more enzyme. Rifampin, carbamazepine, and St John's wort do this by activating the **pregnane X receptor**, a nuclear receptor that switches on the genes for CYP3A4 and other handling proteins. Induction needs new protein, so it builds over one to two weeks and fades as slowly. It can make contraceptives or transplant drugs fail, and it can make a prodrug unexpectedly strong.\r\n\r\nNot every interaction runs through an enzyme. **P-glycoprotein** is a pump in the gut wall, kidney, and blood–brain barrier that pushes drugs back out of cells. Digoxin is hardly metabolized but depends on this pump, so drugs that inhibit or induce it change digoxin levels.\r\n\r\n## Inherited differences\r\n\r\nPeople differ in the enzymes they inherit. A **genetic polymorphism** is a gene variant common enough to matter. CYP2D6 is the best-known case. A **poor metabolizer**, with no working copies, gets little effect from codeine because little becomes morphine. An **ultrarapid metabolizer**, with extra copies, makes morphine so fast that an ordinary dose can stop breathing; deaths in children led regulators to restrict codeine. Other enzymes vary too. A **slow acetylator** clears isoniazid slowly and is more prone to its nerve damage, and someone with **TPMT deficiency** can suffer life-threatening marrow suppression from a standard dose of azathioprine. For several such drug–gene pairs, professional guidelines now say how to adjust the dose or choose another drug when a genotype is known."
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
      "puzzleId": "drug-metabolism-and-interactions",
      "puzzleRevision": "fnv1a32:f854d588",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cytochrome P450": {
          "x": 197.44,
          "y": 282.87,
          "pinned": false
        },
        "term:oxidation": {
          "x": 319.2,
          "y": 304.05,
          "pinned": false
        },
        "term:hydrolysis": {
          "x": 81.47,
          "y": 334,
          "pinned": false
        },
        "term:prodrug": {
          "x": 162.72,
          "y": 394.91,
          "pinned": false
        },
        "term:conjugation": {
          "x": 764.42,
          "y": 389.02,
          "pinned": false
        },
        "term:glucuronidation": {
          "x": 889.46,
          "y": 353.82,
          "pinned": false
        },
        "term:sulfation": {
          "x": 842.32,
          "y": 468.09,
          "pinned": false
        },
        "term:acetylation": {
          "x": 787.04,
          "y": 273.92,
          "pinned": false
        },
        "term:glutathione conjugation": {
          "x": 634.85,
          "y": 303.8,
          "pinned": false
        },
        "term:enzyme inhibitor": {
          "x": 352.12,
          "y": 172.09,
          "pinned": false
        },
        "term:enzyme inducer": {
          "x": 256.75,
          "y": 66.21,
          "pinned": false
        },
        "term:pregnane X receptor": {
          "x": 505.33,
          "y": 132.46,
          "pinned": false
        },
        "term:P-glycoprotein": {
          "x": 389.2,
          "y": 34.48,
          "pinned": false
        },
        "term:genetic polymorphism": {
          "x": 522.9,
          "y": 449.14,
          "pinned": false
        },
        "term:poor metabolizer": {
          "x": 678.81,
          "y": 490.86,
          "pinned": false
        },
        "term:ultrarapid metabolizer": {
          "x": 342.61,
          "y": 447.81,
          "pinned": false
        },
        "term:slow acetylator": {
          "x": 579.13,
          "y": 597,
          "pinned": false
        },
        "term:TPMT deficiency": {
          "x": 437.4,
          "y": 582.31,
          "pinned": false
        },
        "term:CYP3A4": {
          "x": 234.85,
          "y": 175.03,
          "pinned": false
        },
        "term:CYP2D6": {
          "x": 209.76,
          "y": 477.84,
          "pinned": false
        },
        "term:reactive metabolite": {
          "x": 454.91,
          "y": 292.4,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3319.2,
        "score": 3319.202729628103
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T23:50:30.212Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "drug-metabolism-and-interactions",
      "puzzleRevision": "fnv1a32:f854d588",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 175.64,
          "pinned": false
        },
        "cluster:1": {
          "x": 182.42,
          "y": 318,
          "pinned": false
        },
        "cluster:2": {
          "x": 777.58,
          "y": 318,
          "pinned": false
        },
        "cluster:3": {
          "x": 480,
          "y": 460.36,
          "pinned": false
        }
      },
      "bridges": {
        "term:CYP3A4": {
          "x": 636.13,
          "y": 231.48,
          "pinned": false
        },
        "term:CYP2D6": {
          "x": 376,
          "y": 318,
          "pinned": false
        },
        "term:reactive metabolite": {
          "x": 279.16,
          "y": 121.17,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "cytochrome P450",
          "oxidation",
          "hydrolysis",
          "prodrug"
        ],
        "cluster:1": [
          "conjugation",
          "glucuronidation",
          "sulfation",
          "acetylation",
          "glutathione conjugation"
        ],
        "cluster:2": [
          "enzyme inhibitor",
          "enzyme inducer",
          "pregnane X receptor",
          "P-glycoprotein"
        ],
        "cluster:3": [
          "genetic polymorphism",
          "poor metabolizer",
          "ultrarapid metabolizer",
          "slow acetylator",
          "TPMT deficiency"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "oxidation",
          "hydrolysis",
          "cytochrome P450",
          "prodrug"
        ],
        "cluster:1": [
          "sulfation",
          "conjugation",
          "glutathione conjugation",
          "glucuronidation",
          "acetylation"
        ],
        "cluster:2": [
          "enzyme inducer",
          "enzyme inhibitor",
          "pregnane X receptor",
          "P-glycoprotein"
        ],
        "cluster:3": [
          "slow acetylator",
          "ultrarapid metabolizer",
          "genetic polymorphism",
          "poor metabolizer",
          "TPMT deficiency"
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
        "totalLength": 760.966551493389
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T23:50:30.232Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "drug-metabolism-and-interactions",
      "puzzleRevision": "fnv1a32:f854d588",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cytochrome P450": {
          "x": 677.83,
          "y": 318.83
        },
        "term:oxidation": {
          "x": 666.19,
          "y": 445.7
        },
        "term:hydrolysis": {
          "x": 901.62,
          "y": 290.06
        },
        "term:prodrug": {
          "x": 796.65,
          "y": 291.11
        },
        "term:conjugation": {
          "x": 488.95,
          "y": 598
        },
        "term:glucuronidation": {
          "x": 354.83,
          "y": 598
        },
        "term:sulfation": {
          "x": 207.9,
          "y": 598
        },
        "term:acetylation": {
          "x": 98.2,
          "y": 573.33
        },
        "term:glutathione conjugation": {
          "x": 440.25,
          "y": 451.44
        },
        "term:enzyme inhibitor": {
          "x": 522.67,
          "y": 298
        },
        "term:enzyme inducer": {
          "x": 98,
          "y": 442.88
        },
        "term:pregnane X receptor": {
          "x": 79.85,
          "y": 288.54
        },
        "term:P-glycoprotein": {
          "x": 108.16,
          "y": 135.81
        },
        "term:genetic polymorphism": {
          "x": 217.11,
          "y": 22
        },
        "term:poor metabolizer": {
          "x": 382.5,
          "y": 22
        },
        "term:ultrarapid metabolizer": {
          "x": 738.07,
          "y": 160.88
        },
        "term:slow acetylator": {
          "x": 645.37,
          "y": 22
        },
        "term:TPMT deficiency": {
          "x": 827.48,
          "y": 22
        },
        "term:CYP3A4": {
          "x": 576.39,
          "y": 405.89
        },
        "term:CYP2D6": {
          "x": 612.09,
          "y": 221.09
        },
        "term:reactive metabolite": {
          "x": 633.92,
          "y": 581.84
        },
        "cluster:0": {
          "x": 796.51,
          "y": 417.43
        },
        "cluster:1": {
          "x": 254.24,
          "y": 472.3
        },
        "cluster:2": {
          "x": 305.73,
          "y": 240.13
        },
        "cluster:3": {
          "x": 516.38,
          "y": 123.05
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-23T23:50:31.177Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-10-24T01:46:04.748Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
