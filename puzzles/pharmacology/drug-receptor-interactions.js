// Generated from content/puzzles/drug-receptor-interactions.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "drug-receptor-interactions",
  "title": "Pharmacodynamics: how drugs act on receptors",
  "category": "pharmacology",
  "info": {
    "text": "What a drug does to the body depends on two separate properties: how tightly it binds its receptor and what it does once bound. Dose–response curves turn those properties into measurable potency, efficacy, and safety.",
    "links": [
      {
        "href": "wiki:Pharmacodynamics"
      }
    ],
    "citations": [
      {
        "title": "Basic & Clinical Pharmacology, 16th ed., ch. 2 Drug Receptors & Pharmacodynamics",
        "author": "Todd W. Vanderah (ed.); chapter by Mark von Zastrow",
        "publisher": "McGraw Hill",
        "year": "2024"
      },
      {
        "title": "Goodman & Gilman's The Pharmacological Basis of Therapeutics, 14th ed., ch. 3 Pharmacodynamics: Molecular Mechanisms of Drug Action",
        "author": "Laurence L. Brunton, Björn C. Knollmann (eds.)",
        "publisher": "McGraw Hill",
        "year": "2023"
      },
      {
        "title": "Rang & Dale's Pharmacology, 10th ed., ch. 2 How drugs act: general principles",
        "author": "James M. Ritter, Rod J. Flower, Graeme Henderson, Yoon Kong Loke, David MacEwan, Emma Robinson, James Fullerton",
        "publisher": "Elsevier",
        "year": "2023"
      }
    ]
  },
  "clusters": [
    {
      "id": "receptor-binding",
      "name": "Receptor binding",
      "color": "teal",
      "fact": "A drug acts only while bound. Affinity is how tightly it binds, measured by the dissociation constant: the concentration that fills half the receptors at equilibrium. Receptor occupancy follows from affinity and concentration. Some drugs bind an allosteric site, away from where the natural ligand binds, and change how the receptor responds.",
      "terms": [
        "affinity",
        "dissociation constant",
        "receptor occupancy",
        "allosteric site"
      ],
      "seeds": [
        "affinity",
        "dissociation constant"
      ],
      "termInfo": {
        "affinity": "How strongly a drug binds its receptor. High affinity means a low concentration is enough to bind.",
        "allosteric site": {
          "text": "A binding site separate from the one the natural ligand uses. Drugs bound there do not compete with the ligand; they raise or lower the receptor's response to it. Benzodiazepines act this way at GABA-A receptors.",
          "links": [
            {
              "href": "wiki:Allosteric modulator"
            }
          ]
        },
        "dissociation constant": {
          "text": "K_D: the drug concentration at which half the receptors are occupied at equilibrium. The lower the K_D, the higher the affinity.",
          "links": [
            {
              "href": "wiki:Dissociation constant"
            }
          ]
        },
        "receptor occupancy": "The fraction of receptors with drug bound at a given moment; it rises with concentration and affinity toward a maximum of 100%."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Ligand (biochemistry)"
          }
        ]
      }
    },
    {
      "id": "agonist-types",
      "name": "Kinds of agonist",
      "color": "blue",
      "fact": "Once bound, a drug may activate its receptor fully, partly, or below its resting level. A full agonist can produce the system's largest response, a partial agonist a smaller one even at full occupancy, and an inverse agonist reduces the constitutive activity some receptors show with no drug bound.",
      "terms": [
        "full agonist",
        "partial agonist",
        "inverse agonist",
        "constitutive activity"
      ],
      "seeds": [
        "full agonist",
        "partial agonist"
      ],
      "termInfo": {
        "constitutive activity": "Signaling a receptor produces with no ligand bound, because some receptors spontaneously adopt the active shape. Without it, an inverse agonist would have nothing to reduce.",
        "full agonist": "A drug that, at high enough occupancy, activates the receptor enough to produce the largest response the tissue can give. Morphine is a full agonist at μ-opioid receptors.",
        "inverse agonist": {
          "text": "A drug that binds a constitutively active receptor and pushes its activity below the resting level, producing an effect opposite to an agonist's.",
          "links": [
            {
              "href": "wiki:Inverse agonist"
            }
          ]
        },
        "partial agonist": {
          "text": "A drug whose response stays below the full agonist's even when every receptor is occupied. Buprenorphine is a partial agonist at μ-opioid receptors.",
          "links": [
            {
              "href": "wiki:Partial agonist"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Agonist"
          }
        ]
      }
    },
    {
      "id": "kinds-of-antagonism",
      "name": "Kinds of antagonism",
      "color": "amber",
      "fact": "An antagonist reduces an agonist's effect. A competitive antagonist occupies the same site reversibly, so enough agonist outcompetes it; an irreversible antagonist binds covalently and removes receptors from use. Other antagonists never touch the agonist's receptor: a physiological antagonist produces the opposite effect through a different receptor, and a chemical antagonist binds the drug itself.",
      "terms": [
        "competitive antagonist",
        "irreversible antagonist",
        "physiological antagonist",
        "chemical antagonist"
      ],
      "seeds": [
        "competitive antagonist",
        "irreversible antagonist"
      ],
      "termInfo": {
        "chemical antagonist": "A substance that binds the active drug itself and inactivates it before it reaches its receptor. Protamine neutralizes heparin this way.",
        "competitive antagonist": "Binds the agonist's site reversibly. Raising the agonist concentration displaces it, so the agonist's curve shifts right with its maximum unchanged (surmountable antagonism). Naloxone at opioid receptors is the classic example.",
        "irreversible antagonist": {
          "text": "Binds covalently or so tightly that it does not come off; also called noncompetitive. Each bound receptor is lost until the cell makes new ones, so extra agonist cannot fully restore the response. Phenoxybenzamine at α receptors is an example.",
          "links": [
            {
              "href": "wiki:Irreversible antagonist"
            }
          ]
        },
        "physiological antagonist": "A drug that opposes another by acting on a different receptor with the opposite effect. Epinephrine reverses histamine's bronchoconstriction this way in anaphylaxis."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Receptor antagonist"
          }
        ]
      }
    },
    {
      "id": "graded-curve",
      "name": "The graded dose–response curve",
      "color": "magenta",
      "fact": "Measured in one tissue or patient, response rises smoothly with dose and levels off. Plotted against the logarithm of dose this graded curve is S-shaped. Its midpoint, the EC50, measures potency: the lower the EC50, the less drug it takes.",
      "terms": [
        "graded dose–response curve",
        "potency",
        "EC50"
      ],
      "seeds": [
        "graded dose–response curve",
        "potency"
      ],
      "termInfo": {
        "EC50": {
          "text": "The concentration that produces half of the drug's own maximal response in a single tissue or subject; the standard measure of potency.",
          "links": [
            {
              "href": "wiki:EC50"
            }
          ]
        },
        "graded dose–response curve": "A plot of the size of a response in a single subject against dose or concentration, usually on a log scale, where it forms an S-shaped curve.",
        "potency": {
          "text": "How much drug is needed for a given effect. A more potent drug works at a lower dose; potency says nothing about how large an effect the drug can reach.",
          "links": [
            {
              "href": "wiki:Potency (pharmacology)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Dose–response relationship"
          }
        ]
      }
    },
    {
      "id": "margin-of-safety",
      "name": "Margin of safety",
      "color": "olive",
      "fact": "Safety is judged across a population. The dose that produces the desired effect in half of subjects (ED50) is compared with the dose that produces a toxic effect in half (TD50). Their ratio is the therapeutic index; in practice the therapeutic window is the range of concentrations that works without unacceptable toxicity.",
      "terms": [
        "therapeutic index",
        "therapeutic window",
        "ED50",
        "TD50"
      ],
      "seeds": [
        "therapeutic index",
        "therapeutic window"
      ],
      "termInfo": {
        "ED50": {
          "text": "Median effective dose: the dose at which half the population shows the specified therapeutic effect. (In animal studies the lethal counterpart is the LD50.)",
          "links": [
            {
              "href": "wiki:ED50"
            }
          ]
        },
        "TD50": "Median toxic dose: the dose at which half the population shows a specified toxic effect.",
        "therapeutic index": "TD50 divided by ED50. A large index means toxic doses are far above effective ones; warfarin, digoxin, and lithium have small indices.",
        "therapeutic window": "The range of doses or plasma concentrations between the minimum that works and the point where toxicity becomes unacceptable; the clinical counterpart of the therapeutic index."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Therapeutic index"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "maximal-efficacy",
      "term": "maximal efficacy",
      "clusters": [
        1,
        3
      ],
      "fact": "Efficacy is a drug's ability to activate the receptor once bound. It sets the height of the graded curve's plateau, the maximal efficacy (Emax): a full agonist reaches the top, a partial agonist levels off below it no matter how much is given.",
      "info": {
        "text": "Emax is the plateau; potency is how far left the curve sits.",
        "links": [
          {
            "href": "wiki:Efficacy"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "partial agonist",
        "graded dose–response curve"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "spare-receptors",
      "term": "spare receptors",
      "clusters": [
        0,
        3
      ],
      "fact": "In many tissues a full response needs only a fraction of the receptors occupied, because the signal is amplified downstream. The leftover receptors are spare, so the EC50 lies well below the dissociation constant, and an irreversible antagonist can remove some receptors before the maximum falls.",
      "info": {
        "text": "Also called receptor reserve. Heart muscle has a large reserve of β-adrenergic receptors.",
        "links": [
          {
            "href": "wiki:Receptor theory"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "dissociation constant",
        "EC50"
      ],
      "direction": {
        "kind": "undirected"
      }
    },
    {
      "id": "neutral-antagonist",
      "term": "neutral antagonist",
      "clusters": [
        1,
        2
      ],
      "fact": "A neutral antagonist binds with affinity but no efficacy: alone it changes nothing, even at a constitutively active receptor, but it blocks agonists and inverse agonists alike. It marks the zero point between an agonist's positive efficacy and an inverse agonist's negative efficacy.",
      "info": "Many drugs sold as antagonists turn out to be weak inverse agonists.",
      "relationKind": "contrast",
      "idealTerms": [
        "inverse agonist",
        "competitive antagonist"
      ],
      "direction": {
        "kind": "undirected"
      }
    },
    {
      "id": "quantal-curve",
      "term": "quantal dose–response curve",
      "clusters": [
        3,
        4
      ],
      "fact": "A quantal curve records an all-or-none outcome, such as sleep or a seizure, and plots the fraction of a population that shows it at each dose. Where a graded curve measures how strongly one subject responds, the quantal curve measures how many respond, and supplies the ED50 and TD50 that define the therapeutic index.",
      "info": "The same S shape, a different question: how many respond, rather than how strongly.",
      "relationKind": "contrast",
      "idealTerms": [
        "graded dose–response curve",
        "ED50"
      ],
      "direction": {
        "kind": "undirected"
      }
    },
    {
      "id": "selectivity",
      "term": "selectivity",
      "clusters": [
        0,
        4
      ],
      "fact": "No drug binds only one receptor type. Selectivity is the gap between its affinity for the intended receptor and for others; as the dose rises it occupies those other receptors too, and their effects often set the toxic dose. A more selective drug therefore tends to have a wider margin of safety.",
      "info": {
        "text": "β₁-selective blockers lose that selectivity at high doses and can then narrow the airways through β₂ receptors.",
        "links": [
          {
            "href": "wiki:Binding selectivity"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "affinity",
        "therapeutic index"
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
      "id": "binding-strength",
      "prompt": "Which concepts describe how tightly a drug binds its intended receptor, whatever its concentration?",
      "explanation": "Both are properties of one drug–receptor pair. Receptor occupancy also depends on how much drug is present, and selectivity compares affinities across several receptor types.",
      "targets": [
        "affinity",
        "dissociation constant"
      ],
      "reasons": {
        "affinity": "The binding strength itself.",
        "dissociation constant": "The number that measures it: lower K_D, tighter binding."
      }
    },
    {
      "id": "occupancy",
      "prompt": "Which concept depends on both a drug's affinity and the concentration present?",
      "explanation": "Affinity and the dissociation constant are fixed for a given drug and receptor; occupancy is what they produce at a particular concentration.",
      "targets": [
        "receptor occupancy"
      ],
      "reasons": {
        "receptor occupancy": "The fraction of receptors bound, which rises with concentration and with affinity."
      }
    },
    {
      "id": "mimic-agonist",
      "prompt": "Which drugs mimic the natural agonist at its own receptor?",
      "explanation": "An inverse agonist pushes activity below rest, a neutral antagonist does nothing on its own, and a physiological antagonist acts at a different receptor.",
      "targets": [
        "full agonist",
        "partial agonist"
      ],
      "reasons": {
        "full agonist": "Activates the receptor as strongly as the tissue allows.",
        "partial agonist": "Activates the same receptor, but less strongly."
      }
    },
    {
      "id": "partial-maximum",
      "prompt": "A partial agonist differs from a full agonist in which property of its graded curve?",
      "explanation": "The two can have any potency relative to each other; what separates them is the height they can reach.",
      "targets": [
        "maximal efficacy"
      ],
      "reasons": {
        "maximal efficacy": "The partial agonist's plateau sits lower however much is given."
      }
    },
    {
      "id": "resting-activity",
      "prompt": "Which concepts make sense only for a receptor that signals with nothing bound?",
      "explanation": "A neutral antagonist still blocks agonists at a receptor with no resting activity, so it does not depend on constitutive activity.",
      "targets": [
        "constitutive activity",
        "inverse agonist"
      ],
      "reasons": {
        "constitutive activity": "The ligand-free signaling itself.",
        "inverse agonist": "Its effect is to reduce that resting signal."
      }
    },
    {
      "id": "partial-blocks",
      "prompt": "Which drug activates its receptor on its own yet lowers the response to a full agonist given with it?",
      "explanation": "This is why buprenorphine can precipitate withdrawal in someone dependent on a full opioid agonist.",
      "targets": [
        "partial agonist"
      ],
      "reasons": {
        "partial agonist": "It takes receptors from the full agonist and activates them less, so the combined response falls toward its own plateau."
      }
    },
    {
      "id": "no-activation",
      "prompt": "Which drugs bind the agonist's receptor yet produce no activation of their own?",
      "explanation": "A physiological antagonist activates a different receptor, a chemical antagonist binds the drug rather than a receptor, and an inverse agonist actively lowers resting signaling.",
      "targets": [
        "neutral antagonist",
        "competitive antagonist",
        "irreversible antagonist"
      ],
      "reasons": {
        "competitive antagonist": "Occupies the agonist's site without activating it.",
        "irreversible antagonist": "Binds permanently without activating the receptor.",
        "neutral antagonist": "Affinity with zero efficacy, by definition."
      }
    },
    {
      "id": "parallel-shift",
      "prompt": "Which way of binding shifts an agonist's graded curve to the right without lowering its maximum?",
      "explanation": "An irreversible antagonist eventually lowers the maximum. \"Neutral\" describes what an antagonist does alone, not how it binds, so it does not settle the shape of the shift.",
      "targets": [
        "competitive antagonist"
      ],
      "reasons": {
        "competitive antagonist": "Its binding is reversible, so enough agonist always wins the site back."
      }
    },
    {
      "id": "two-stage",
      "prompt": "An antagonist that binds covalently first shifts an agonist's curve to the right and only at higher doses lowers its maximum. Which concepts explain that pattern?",
      "explanation": "Without a receptor reserve, an irreversible antagonist would lower the maximum from the first dose.",
      "targets": [
        "irreversible antagonist",
        "spare receptors"
      ],
      "reasons": {
        "irreversible antagonist": "It removes receptors from use permanently.",
        "spare receptors": "While some remain, the agonist can still reach a full response with fewer receptors; once they are gone, the maximum falls."
      }
    },
    {
      "id": "kd-vs-ec50",
      "prompt": "When a full response needs only a fraction of receptors occupied, which two values move apart?",
      "explanation": "Spare receptors are the reason the two separate; downstream amplification lets a small occupancy produce half the response.",
      "targets": [
        "dissociation constant",
        "EC50"
      ],
      "reasons": {
        "EC50": "Half the maximal response appears here, at a lower concentration.",
        "dissociation constant": "Half the receptors are occupied here."
      }
    },
    {
      "id": "elsewhere",
      "prompt": "Which antagonists reduce a drug's effect without binding to that drug's receptor?",
      "explanation": "Competitive and irreversible antagonists both act at the agonist's own receptor.",
      "targets": [
        "physiological antagonist",
        "chemical antagonist"
      ],
      "reasons": {
        "chemical antagonist": "Binds the drug itself, as protamine binds heparin.",
        "physiological antagonist": "Works through a different receptor with the opposite effect, as epinephrine opposes histamine."
      }
    },
    {
      "id": "allosteric",
      "prompt": "Where can a drug bind to change a receptor's response without competing with the natural ligand?",
      "explanation": "Benzodiazepines bind such a site on the GABA-A receptor and make GABA more effective, which is why they need GABA to work.",
      "targets": [
        "allosteric site"
      ],
      "reasons": {
        "allosteric site": "A separate site from which a drug raises or lowers the response to the ligand."
      }
    },
    {
      "id": "more-potent",
      "prompt": "Drug A reaches the same peak effect as Drug B at one tenth the dose. Which concepts capture how A differs?",
      "explanation": "Their maximal efficacy is identical, so the difference is entirely in where the curve sits. Higher potency alone does not make a drug better; a larger dose of B does the same job.",
      "targets": [
        "potency",
        "EC50"
      ],
      "reasons": {
        "EC50": "A's EC50 is lower, the measure of that difference.",
        "potency": "A is more potent: it needs less drug."
      }
    },
    {
      "id": "one-subject",
      "prompt": "Which plot follows how strongly a single subject responds as the dose rises?",
      "explanation": "A quantal curve answers a different question: how many in a population show an all-or-none effect.",
      "targets": [
        "graded dose–response curve"
      ],
      "reasons": {
        "graded dose–response curve": "It records the size of a continuous response in one tissue or patient."
      }
    },
    {
      "id": "population-curve",
      "prompt": "Which plot records the fraction of a population showing an all-or-none effect at each dose?",
      "explanation": "Separate quantal curves for the therapeutic effect and for a toxic effect are what the safety measures are built from.",
      "targets": [
        "quantal dose–response curve"
      ],
      "reasons": {
        "quantal dose–response curve": "It counts responders rather than measuring response size."
      }
    },
    {
      "id": "median-doses",
      "prompt": "Which doses are read off quantal dose–response curves?",
      "explanation": "EC50 is a concentration read off a graded curve in one subject. The therapeutic index is calculated from ED50 and TD50, not read off a curve.",
      "targets": [
        "ED50",
        "TD50"
      ],
      "reasons": {
        "ED50": "Where half the population shows the therapeutic effect.",
        "TD50": "Where half shows the toxic effect."
      }
    },
    {
      "id": "safety-gap",
      "prompt": "Which concepts express how far a drug's effective doses lie from its toxic ones?",
      "explanation": "A narrow gap, as with digoxin or lithium, is why some drugs need their blood levels monitored.",
      "targets": [
        "therapeutic index",
        "therapeutic window"
      ],
      "reasons": {
        "therapeutic index": "The ratio TD50 / ED50.",
        "therapeutic window": "The range of concentrations that works without unacceptable toxicity."
      }
    },
    {
      "id": "off-target",
      "prompt": "Which property does a drug lose as its dose rises, so that it begins acting at other receptor types?",
      "explanation": "Those off-target effects often set the toxic dose, which is why selectivity shapes the margin of safety.",
      "targets": [
        "selectivity"
      ],
      "reasons": {
        "selectivity": "Its preference for one receptor is relative, so high concentrations fill the others too."
      }
    }
  ],
  "lensMode": "sequential",
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What a drug does once it arrives",
    "summary": "How binding, activation, and blockade at a receptor become the dose–response curves used to compare drugs and judge their safety.",
    "estimatedMinutes": 7,
    "content": {
      "mediaType": "text/markdown",
      "text": "Pharmacology is usually split into two questions. Pharmacokinetics asks what the body does to a drug: how it is absorbed, spread, and removed. Pharmacodynamics asks what the drug does to the body. Most drugs act by binding a receptor, a protein whose job is to recognize a signal and change the cell's behavior. The machinery inside the cell (G proteins, second messengers, kinases) belongs to physiology. Pharmacodynamics asks something narrower: what does this particular molecule do when it reaches that receptor, and how does the answer change with dose?\r\n\r\n## Binding\r\n\r\nA drug acts only while it is bound, and binding is reversible for most drugs. **Affinity** is how tightly a drug binds. It is measured by the **dissociation constant** (K_D), the concentration at which half the receptors are occupied at equilibrium; a low K_D means high affinity. **Receptor occupancy**, the fraction of receptors bound at any moment, follows from affinity and from how much drug is present. Most drugs bind where the body's own ligand binds, but some bind an **allosteric site** elsewhere on the receptor and change how strongly it responds to its ligand. Benzodiazepines work this way: they do nothing at the GABA-A receptor unless GABA is also there.\r\n\r\nNo drug binds only one receptor. **Selectivity** is the margin between a drug's affinity for its intended target and for everything else, and it is relative. Raise the dose far enough and the drug occupies the other receptors too.\r\n\r\n## Activation\r\n\r\nBinding is not the same as acting. **Efficacy** is a separate property: the drug's ability to change the receptor once bound. A **full agonist** can produce the largest response the tissue is capable of. A **partial agonist** binds the same receptor but, even with every receptor occupied, produces less. That gives it a double character. Alone it activates; given alongside a full agonist it takes receptors from it and pulls the combined response down toward its own lower ceiling. Buprenorphine, a partial agonist at opioid receptors, can therefore bring on withdrawal in someone dependent on heroin or morphine.\r\n\r\nSome receptors signal a little even with nothing bound, a **constitutive activity**. An **inverse agonist** reduces that resting signal. Between the two lies the **neutral antagonist**, with affinity but zero efficacy: it changes nothing by itself and blocks whatever else tries to bind.\r\n\r\n## Blocking\r\n\r\nAntagonists differ in how they block. A **competitive antagonist** binds the agonist's own site reversibly, so a high enough agonist concentration wins the site back. The agonist still reaches its full effect; it just needs more drug. Naloxone reverses an opioid overdose this way. An **irreversible antagonist** binds covalently or nearly so, and each receptor it takes is lost until the cell makes a new one. Extra agonist cannot fully overcome it.\r\n\r\nTwo kinds of antagonism involve no receptor competition at all. A **physiological antagonist** produces the opposite effect through a different receptor: epinephrine opens airways that histamine has narrowed. A **chemical antagonist** binds the drug itself, as protamine binds heparin.\r\n\r\n## Reading a dose–response curve\r\n\r\nMeasure one tissue's or one patient's response at increasing doses and plot it against the logarithm of dose. The result is a **graded dose–response curve**, an S shape that rises and then levels off. Two things can be read from it. The height of the plateau is the drug's **maximal efficacy**. The position of the curve along the dose axis is its **potency**, usually stated as the **EC50**, the concentration that gives half of that drug's maximum. Potency and efficacy are independent: a drug can be potent and weak, or need a large dose to produce a large effect. For treatment, efficacy usually matters more, because a less potent drug can simply be given in a larger dose.\r\n\r\nThe EC50 often lies well below the dissociation constant. Many tissues amplify the signal so strongly that a full response needs only a fraction of the receptors occupied; the rest are **spare receptors**. This explains a telling pattern. An irreversible antagonist at first only shifts the curve to the right, because the agonist can still reach its maximum with the receptors left. Only once the reserve is used up does the maximum fall.\r\n\r\n## How safe is a dose?\r\n\r\nSafety is a population question. A **quantal dose–response curve** records an all-or-none outcome and plots the fraction of people who show it at each dose. From one such curve comes the **ED50**, the dose that produces the desired effect in half the population; from another, the **TD50**, the dose that produces a specified toxicity in half. Their ratio, TD50 / ED50, is the **therapeutic index**. In the clinic the more useful idea is the **therapeutic window**, the range of blood concentrations that works without unacceptable toxicity. Warfarin, digoxin, and lithium have narrow windows, which is why their levels are monitored. Selectivity returns here: the toxic dose is often simply the dose at which a drug starts filling receptors it was never meant for."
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
      "puzzleId": "drug-receptor-interactions",
      "puzzleRevision": "fnv1a32:a0335add",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:affinity": {
          "x": 844.81,
          "y": 293.29,
          "pinned": false
        },
        "term:dissociation constant": {
          "x": 851.46,
          "y": 432.48,
          "pinned": false
        },
        "term:receptor occupancy": {
          "x": 973.27,
          "y": 312.69,
          "pinned": false
        },
        "term:allosteric site": {
          "x": 893.73,
          "y": 183.23,
          "pinned": false
        },
        "term:full agonist": {
          "x": 249.02,
          "y": 687,
          "pinned": false
        },
        "term:partial agonist": {
          "x": 371.7,
          "y": 635.7,
          "pinned": false
        },
        "term:inverse agonist": {
          "x": 254.77,
          "y": 554.27,
          "pinned": false
        },
        "term:constitutive activity": {
          "x": 110.05,
          "y": 625.71,
          "pinned": false
        },
        "term:competitive antagonist": {
          "x": 301.92,
          "y": 396.63,
          "pinned": false
        },
        "term:irreversible antagonist": {
          "x": 323.59,
          "y": 208.13,
          "pinned": false
        },
        "term:physiological antagonist": {
          "x": 481,
          "y": 324.97,
          "pinned": false
        },
        "term:chemical antagonist": {
          "x": 161.97,
          "y": 288.03,
          "pinned": false
        },
        "term:graded dose–response curve": {
          "x": 601.16,
          "y": 686.99,
          "pinned": false
        },
        "term:potency": {
          "x": 753.12,
          "y": 687,
          "pinned": false
        },
        "term:EC50": {
          "x": 721.51,
          "y": 610.7,
          "pinned": false
        },
        "term:therapeutic index": {
          "x": 655.26,
          "y": 293.09,
          "pinned": false
        },
        "term:therapeutic window": {
          "x": 655.96,
          "y": 134.85,
          "pinned": false
        },
        "term:ED50": {
          "x": 745.35,
          "y": 363.17,
          "pinned": false
        },
        "term:TD50": {
          "x": 571.17,
          "y": 215.9,
          "pinned": false
        },
        "term:maximal efficacy": {
          "x": 487.34,
          "y": 547.15,
          "pinned": false
        },
        "term:spare receptors": {
          "x": 827.75,
          "y": 592.12,
          "pinned": false
        },
        "term:neutral antagonist": {
          "x": 138.51,
          "y": 456.4,
          "pinned": false
        },
        "term:quantal dose–response curve": {
          "x": 657.93,
          "y": 479.67,
          "pinned": false
        },
        "term:selectivity": {
          "x": 768.37,
          "y": 217.21,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4346.26,
        "score": 4346.260604433183
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T15:35:25.209Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "drug-receptor-interactions",
      "puzzleRevision": "fnv1a32:a0335add",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 297.76,
          "y": 174.73,
          "pinned": true
        },
        "cluster:1": {
          "x": 755.54,
          "y": 184.1,
          "pinned": false
        },
        "cluster:2": {
          "x": 952.1,
          "y": 405.95,
          "pinned": false
        },
        "cluster:3": {
          "x": 592.97,
          "y": 568.45,
          "pinned": false
        },
        "cluster:4": {
          "x": 174.45,
          "y": 447.02,
          "pinned": false
        }
      },
      "bridges": {
        "term:maximal efficacy": {
          "x": 722.3,
          "y": 396.17,
          "pinned": false
        },
        "term:spare receptors": {
          "x": 481.99,
          "y": 408.86,
          "pinned": false
        },
        "term:neutral antagonist": {
          "x": 979.47,
          "y": 242.98,
          "pinned": false
        },
        "term:quantal dose–response curve": {
          "x": 363.81,
          "y": 555.78,
          "pinned": false
        },
        "term:selectivity": {
          "x": 338.65,
          "y": 361.1,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "affinity",
          "dissociation constant",
          "receptor occupancy",
          "allosteric site"
        ],
        "cluster:1": [
          "full agonist",
          "partial agonist",
          "inverse agonist",
          "constitutive activity"
        ],
        "cluster:2": [
          "competitive antagonist",
          "irreversible antagonist",
          "physiological antagonist",
          "chemical antagonist"
        ],
        "cluster:3": [
          "graded dose–response curve",
          "potency",
          "EC50"
        ],
        "cluster:4": [
          "therapeutic index",
          "therapeutic window",
          "ED50",
          "TD50"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "allosteric site",
          "receptor occupancy",
          "dissociation constant",
          "affinity"
        ],
        "cluster:1": [
          "full agonist",
          "constitutive activity",
          "inverse agonist",
          "partial agonist"
        ],
        "cluster:2": [
          "competitive antagonist",
          "physiological antagonist",
          "irreversible antagonist",
          "chemical antagonist"
        ],
        "cluster:3": [
          "EC50",
          "graded dose–response curve",
          "potency"
        ],
        "cluster:4": [
          "TD50",
          "therapeutic index",
          "therapeutic window",
          "ED50"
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
        "totalLength": 1489.9361483999598
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-24T03:01:59.338Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "drug-receptor-interactions",
      "puzzleRevision": "fnv1a32:a0335add",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:affinity": {
          "x": 704.91,
          "y": 143.67
        },
        "term:dissociation constant": {
          "x": 443.15,
          "y": 187.03
        },
        "term:receptor occupancy": {
          "x": 452.65,
          "y": 22
        },
        "term:allosteric site": {
          "x": 713.44,
          "y": 22
        },
        "term:full agonist": {
          "x": 234.62,
          "y": 688
        },
        "term:partial agonist": {
          "x": 307.05,
          "y": 542.01
        },
        "term:inverse agonist": {
          "x": 451.95,
          "y": 564.86
        },
        "term:constitutive activity": {
          "x": 133.82,
          "y": 571.29
        },
        "term:competitive antagonist": {
          "x": 603.52,
          "y": 489.02
        },
        "term:irreversible antagonist": {
          "x": 960.46,
          "y": 500.51
        },
        "term:physiological antagonist": {
          "x": 951.09,
          "y": 656.23
        },
        "term:chemical antagonist": {
          "x": 749,
          "y": 656.23
        },
        "term:graded dose–response curve": {
          "x": 285.61,
          "y": 307.08
        },
        "term:potency": {
          "x": 80.77,
          "y": 149.66
        },
        "term:EC50": {
          "x": 229.76,
          "y": 150.31
        },
        "term:therapeutic index": {
          "x": 804.74,
          "y": 226.64
        },
        "term:therapeutic window": {
          "x": 957.68,
          "y": 172.57
        },
        "term:ED50": {
          "x": 720.82,
          "y": 395.99
        },
        "term:TD50": {
          "x": 934.54,
          "y": 295.2
        },
        "term:maximal efficacy": {
          "x": 215.64,
          "y": 424.1
        },
        "term:spare receptors": {
          "x": 310.97,
          "y": 78.49
        },
        "term:neutral antagonist": {
          "x": 571.59,
          "y": 636.37
        },
        "term:quantal dose–response curve": {
          "x": 573.64,
          "y": 308.36
        },
        "term:selectivity": {
          "x": 828.42,
          "y": 88.71
        },
        "cluster:0": {
          "x": 586.65,
          "y": 99.51
        },
        "cluster:1": {
          "x": 374.77,
          "y": 688
        },
        "cluster:2": {
          "x": 779.09,
          "y": 533.5
        },
        "cluster:3": {
          "x": 189.01,
          "y": 229.04
        },
        "cluster:4": {
          "x": 834.54,
          "y": 379.68
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-10-24T03:01:33.156Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-10-24T03:02:08.111Z",
    "lensFlowTrace": null
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
