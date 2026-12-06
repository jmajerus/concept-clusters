// Generated from content/puzzles/accretive-health-scandal.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "accretive-health-scandal",
  "title": "The Accretive Health Scandal",
  "category": "bioethics",
  "categories": [
    "bioethics",
    "physiology-medicine",
    "business-organizations"
  ],
  "info": {
    "text": "A hospital vendor's bedside debt-collection tactics exploited patient vulnerability to corrupt informed consent — the legal protections meant to prevent exactly that, the accountability that followed, and the harm that outlasted the bill.",
    "citations": [
      {
        "title": "The Belmont Report: Ethical Principles and Guidelines for the Protection of Human Subjects of Research",
        "publisher": "The National Commission for the Protection of Human Subjects of Biomedical and Behavioral Research",
        "year": "1979",
        "url": "https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/read-the-belmont-report/index.html"
      },
      {
        "title": "Debt Collectors In The ER",
        "publisher": "KFF Health News",
        "url": "https://kffhealthnews.org/health-industry/minnesota-er-al-franken/"
      },
      {
        "title": "Minnesota Attorney General Announces $2.5 Million Settlement with Accretive Health",
        "publisher": "Hunton Andrews Kurth Privacy & Information Security Law Blog",
        "url": "https://www.hunton.com/privacy-and-information-security-law/minnesota-attorney-general-announces-2-5-million-settlement-with-accretive-health"
      },
      {
        "title": "Accretive Health settles shareholder suit for $14 million",
        "publisher": "Crain's Chicago Business",
        "url": "https://www.chicagobusiness.com/article/20130927/NEWS03/130929785/accretive-health-settles-shareholder-suit-for-14-million"
      },
      {
        "title": "Ensuring Patients' Access to Care and Privacy: Are Federal Laws Protecting Patients?",
        "publisher": "U.S. Senate HELP Subcommittee Hearing, 112th Congress",
        "url": "https://www.govinfo.gov/content/pkg/CHRG-112shrg91572/html/CHRG-112shrg91572.htm"
      },
      {
        "title": "At Franken's hearing, patients tell grim debt collection story",
        "publisher": "MPR News",
        "url": "https://www.mprnews.org/story/2012/05/30/health/accretive-franken-hearing"
      },
      {
        "title": "Health Care Debt In The U.S.: The Broad Consequences Of Medical And Dental Bills",
        "publisher": "KFF",
        "url": "https://www.kff.org/health-costs/kff-health-care-debt-survey/"
      },
      {
        "title": "Financial Toxicity, Part I: A New Name for a Growing Problem",
        "author": "S. Yousuf Zafar and Amy P. Abernethy",
        "publisher": "Oncology (Williston Park), 27(2)",
        "year": "2013"
      },
      {
        "title": "Vulnerability in Research Subjects: A Bioethical Taxonomy",
        "author": "Kenneth Kipnis",
        "publisher": "National Bioethics Advisory Commission, Ethical and Policy Issues in Research Involving Human Participants, Vol. II",
        "year": "2001"
      },
      {
        "title": "Identifying and evaluating layers of vulnerability – a way forward",
        "author": "Florencia Luna",
        "publisher": "Developing World Bioethics",
        "year": "2019",
        "url": "https://onlinelibrary.wiley.com/doi/10.1111/dewb.12206"
      },
      {
        "title": "Institutional Betrayal",
        "author": "Carly Parnitzke Smith and Jennifer J. Freyd",
        "publisher": "American Psychologist, 69(6)",
        "year": "2014"
      },
      {
        "title": "Accretive CEO tops $20.6M during first year",
        "publisher": "Healthcare Dive",
        "url": "https://www.healthcaredive.com/news/accretive-ceo-tops-206m-during-first-year/401888/"
      },
      {
        "title": "FTC Approves Final Consent Settling Charges that Accretive Health Failed to Adequately Protect Consumers' Personal Information",
        "publisher": "Federal Trade Commission",
        "year": "2014",
        "url": "https://www.ftc.gov/news-events/news/press-releases/2014/02/ftc-approves-final-consent-settling-charges-accretive-health-failed-adequately-protect-consumers"
      },
      {
        "title": "CFPB Takes Aim at Double Billing and Inflated Charges in Medical Debt Collection",
        "publisher": "Consumer Financial Protection Bureau",
        "year": "2024",
        "url": "https://www.consumerfinance.gov/about-us/newsroom/cfpb-takes-aim-at-double-billing-and-inflated-charges-in-medical-debt-collection/"
      },
      {
        "title": "R1 RCM",
        "publisher": "Wikipedia",
        "url": "wiki:R1 RCM"
      },
      {
        "title": "Patient Registration Representatives",
        "publisher": "R1 RCM",
        "url": "https://www.r1rcm.com/careers/patient-registration/"
      }
    ]
  },
  "clusters": [
    {
      "id": "point-of-care-coercion",
      "name": "Point-of-Care Coercion",
      "color": "teal",
      "fact": "Accretive Health's collectors weren't a separate department the company failed to rein in — pressuring patients for payment mid-treatment was the designed operating model from the start. The company's own internal materials, exposed in Attorney General Swanson's court filing, branded the tactic the \"Accretive Secret Sauce,\" with a tagline touting \"you've never seen ASS like ours\"; a separate internal email called the patients themselves \"deadbeats.\" It worked by turning Belmont's own conditions for corrupted consent — situational vulnerability and undue influence — into a business model. What eventually stopped it wasn't self-correction; it was Minnesota's settlement banning the model outright.",
      "terms": [
        "bedside payment demand",
        "Accretive Secret Sauce",
        "embedded collectors",
        "'deadbeats' internal culture",
        "situational vulnerability",
        "undue influence"
      ],
      "seeds": [
        "bedside payment demand",
        "Accretive Secret Sauce"
      ],
      "termInfo": {
        "bedside payment demand": {
          "text": "A billing agent walked into Deb Waldin's ER bay and demanded $750 while she was curled in pain from a kidney stone, alone, waiting for a doctor.",
          "links": [
            "https://kffhealthnews.org/health-industry/minnesota-er-al-franken/"
          ]
        },
        "Accretive Secret Sauce": {
          "text": "Accretive's own internal name for its bedside-collection tactic, per Minnesota Attorney General Lori Swanson's court filing — company materials reportedly used the acronym \"ASS\" and the tagline \"you've never seen ASS like ours.\""
        },
        "embedded collectors": {
          "text": "Accretive's business model: stationing its own collection employees inside hospital emergency rooms and registration desks, rather than working bills after the fact from an outside office."
        },
        "'deadbeats' internal culture": {
          "text": "An internal email Senator Franken read into the Senate hearing record described patients this way; the employee responsible was reportedly terminated within 24 hours of the email surfacing.",
          "links": [
            "https://kffhealthnews.org/health-industry/minnesota-er-al-franken/"
          ]
        },
        "situational vulnerability": {
          "text": "A temporary, context-produced state of vulnerability (pain, undress, isolation, medication) rather than a permanent trait — the exact condition the Belmont Report's own definition of undue influence invokes, later formalized into a full taxonomy by Kenneth Kipnis and extended by Florencia Luna."
        },
        "undue influence": {
          "text": "The Belmont Report's own term (1979) for an inducement that becomes improper because the person receiving it is vulnerable: \"inducements that would ordinarily be acceptable may become undue influences if the subject is especially vulnerable.\" Written for research ethics, but the definition transfers exactly to a bedside collector and a patient in pain.",
          "links": [
            "https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/read-the-belmont-report/index.html"
          ]
        }
      },
      "info": {
        "text": "The business model Accretive Health built to collect payment from patients at the point of care, and the psychological dynamic that made it work."
      }
    },
    {
      "id": "laws-implicated",
      "name": "Laws the Conduct Implicated",
      "color": "blue",
      "fact": "One act — demanding payment from a patient before treating them — implicated three separate legal protections at once: EMTALA's guarantee of emergency care regardless of ability to pay, HIPAA's data-privacy rules (extended to Accretive by the HITECH Act's business-associate liability, since it held patient data as a hospital's vendor), and Minnesota's own debt-collection and consumer-protection statutes.",
      "terms": [
        "EMTALA",
        "HIPAA business associate",
        "Minnesota debt-collection"
      ],
      "seeds": [
        "EMTALA",
        "HIPAA business associate"
      ],
      "termInfo": {
        "EMTALA": {
          "text": "The Emergency Medical Treatment and Labor Act requires hospitals to provide stabilizing emergency care regardless of a patient's ability to pay — the federal guarantee bedside payment demands put pressure on.",
          "links": [
            "wiki:Emergency Medical Treatment and Active Labor Act"
          ]
        },
        "HIPAA business associate": {
          "text": "HIPAA's privacy rules, extended by the HITECH Act to reach vendors (\"business associates\") like Accretive that handle patient data on a covered entity's behalf, not just hospitals and insurers themselves.",
          "links": [
            "wiki:Health Insurance Portability and Accountability Act"
          ]
        },
        "Minnesota debt-collection": {
          "text": "Minnesota's own state-level debt-collection and consumer-protection statutes, which formed part of the state's civil case against Accretive alongside the federal HIPAA/HITECH claims."
        }
      },
      "info": {
        "text": "The separate federal and state legal protections one act of bedside collection ran into at once."
      }
    },
    {
      "id": "accountability",
      "name": "How Far the Reckoning Reached",
      "color": "amber",
      "fact": "The AG's report, the Senate's hearing, and the state settlement all address the same underlying conduct against patients — but only one of them had power to compel anything. Swanson's report and the Senate hearing built the public record; the settlement is what actually banned the practice.",
      "terms": [
        "state settlement",
        "Senate HELP hearing",
        "Swanson's AG report"
      ],
      "seeds": [
        "state settlement",
        "Senate HELP hearing"
      ],
      "termInfo": {
        "state settlement": {
          "text": "Minnesota's $2.5 million settlement with Accretive, resolving the state's case on behalf of patients — it also barred the company's embedded-collector operating model from the state for two years. A separate, unrelated shareholder lawsuit over securities-fraud claims also settled in 2013, for $14 million — a different harm entirely, borne by investors rather than patients.",
          "links": [
            "https://www.hunton.com/privacy-and-information-security-law/minnesota-attorney-general-announces-2-5-million-settlement-with-accretive-health",
            "https://www.chicagobusiness.com/article/20130927/NEWS03/130929785/accretive-health-settles-shareholder-suit-for-14-million"
          ]
        },
        "Senate HELP hearing": {
          "text": "A May 2012 hearing led by Senator Al Franken, examining whether federal law adequately protects patients' access to care and privacy, with testimony from Swanson, Fairview and Accretive executives, and affected patients.",
          "links": [
            "https://www.govinfo.gov/content/pkg/CHRG-112shrg91572/html/CHRG-112shrg91572.htm"
          ]
        },
        "Swanson's AG report": {
          "text": "Minnesota Attorney General Lori Swanson's investigative report, built from roughly 100,000 documents obtained during the state's lawsuit against Accretive."
        }
      },
      "info": {
        "text": "The public record built about Accretive's conduct, and the one consequence that was actually enforceable."
      }
    },
    {
      "id": "outlasting-harm",
      "name": "The Harm That Outlasts the Bill",
      "color": "magenta",
      "fact": "A hospital is supposed to be exactly the place you can safely be vulnerable in. \"I'm worried that if patients know they'll be asked for pre-payment of services, that they'll stop going to the emergency room when they're sick,\" Senator Franken said at the hearing — naming the actual risk. Trauma researchers, health economists, and psychologists each have their own name for a piece of the same mechanism: a coercive payment experience doesn't end when the encounter does.",
      "terms": [
        "care avoidance",
        "financial toxicity",
        "delayed emergency care",
        "sanctuary trauma",
        "institutional betrayal"
      ],
      "seeds": [
        "care avoidance",
        "financial toxicity"
      ],
      "termInfo": {
        "care avoidance": {
          "text": "Delaying or skipping needed medical care to avoid cost or a bad billing experience — KFF's national debt survey found roughly 2 in 5 people with medical debt do this, and 1 in 5 specifically avoid the provider they owe money to.",
          "links": [
            "https://www.kff.org/health-costs/kff-health-care-debt-survey/"
          ]
        },
        "financial toxicity": {
          "text": "A term coined in oncology research (Zafar & Abernethy, 2013) for the financial burden of care becoming its own source of distress and worse treatment adherence — now used across health economics more broadly."
        },
        "delayed emergency care": {
          "text": "The specific danger Senator Franken named at the hearing: patients who fear a repeat billing encounter putting off emergency treatment until a condition has worsened."
        },
        "sanctuary trauma": {
          "text": "Psychological harm from encountering more trauma in a place expected to be protective — documented in healthcare settings when the clinical encounter itself leaves a patient feeling trapped, coerced, or stripped of control."
        },
        "institutional betrayal": {
          "text": "Jennifer Freyd's term for harm done by, or unaddressed within, an institution someone depends on. Research on healthcare settings specifically found it predicts patients disengaging from care afterward."
        }
      },
      "info": {
        "text": "Why a coercive payment encounter doesn't end when the bill does — the psychological and economic vocabulary for the harm it leaves behind."
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-business-associate",
      "term": "business-associate status",
      "clusters": [
        0,
        1
      ],
      "fact": "Accretive became a HIPAA \"business associate\" — a company that isn't itself a hospital or insurer but has direct access to patient data — precisely because its embedded collector staffing model put its own employees inside hospital operations.",
      "info": {
        "text": "Business-associate status wasn't automatic — it followed directly from putting Accretive's own staff and systems inside hospital operations, with access to the same patient data the hospital held."
      },
      "relationKind": "foundation",
      "idealTerms": [
        "embedded collectors",
        "HIPAA business associate"
      ]
    },
    {
      "id": "bridge-first-hitech-enforcement",
      "term": "enforcement precedent",
      "clusters": [
        1,
        2
      ],
      "fact": "Minnesota's settlement mattered beyond its dollar figure because it was the first case actually enforcing the HITECH Act's then-new direct liability for business associates, turning a statutory category into an enforced precedent.",
      "info": {
        "text": "Before this case, HITECH's direct liability for business associates was mostly theoretical; Minnesota's settlement was the first time it was actually enforced against one."
      },
      "relationKind": "continuity",
      "idealTerms": [
        "HIPAA business associate",
        "state settlement"
      ]
    },
    {
      "id": "bridge-two-year-ban",
      "term": "operating ban",
      "clusters": [
        0,
        2
      ],
      "fact": "The settlement didn't just fine Accretive — it barred the embedded-collector model itself from Minnesota for two years, then required the attorney general's explicit sign-off before the company could resume at all, a condition that ran through November 2018. The company that would have needed that permission had, by then, changed its name — not what it did.",
      "info": {
        "text": "A fine punishes what already happened; a structural ban tries to prevent a repeat — this settlement did both, aiming at the model itself, not just its output."
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "embedded collectors",
        "state settlement"
      ]
    },
    {
      "id": "bridge-coercive-encounter",
      "term": "coercive payment encounter",
      "clusters": [
        0,
        3
      ],
      "fact": "A patient pressured for payment mid-crisis learns to associate the emergency room itself with a threat, not just the illness that brought them there.",
      "info": {
        "text": "The behavioral link between the two clusters: it's this specific kind of encounter, not medical debt in the abstract, that teaches a patient to fear the next visit."
      },
      "relationKind": "foundation",
      "idealTerms": [
        "bedside payment demand",
        "care avoidance"
      ]
    },
    {
      "id": "bridge-frankens-fear",
      "term": "the hearing's fear",
      "clusters": [
        2,
        3
      ],
      "fact": "Senator Franken named this exact harm in his own opening statement at the hearing — the fear that motivated the entire inquiry is precisely the mechanism this cluster documents.",
      "info": {
        "text": "The senator running the hearing wasn't reacting to a hypothetical — he named exactly the outcome this cluster's evidence documents."
      },
      "relationKind": "continuity",
      "idealTerms": [
        "Senate HELP hearing",
        "delayed emergency care"
      ]
    }
  ],
  "lenses": [
    {
      "id": "one-dynamic-two-parties",
      "prompt": "Which two terms name the same coercive dynamic from each side of the encounter — one for what the patient was experiencing, one for what the collector was exploiting?",
      "explanation": "Same interaction, same source: the Belmont Report names both sides of it in one definition — a patient's situational vulnerability is exactly what turns an ordinary inducement into undue influence.",
      "color": "blue",
      "targets": [
        "situational vulnerability",
        "undue influence"
      ],
      "reasons": {
        "situational vulnerability": "Names the patient's side: a temporary, context-produced state of vulnerability.",
        "undue influence": "Names the collector's side: exploiting a position of authority over someone in that state."
      }
    },
    {
      "id": "safety-and-its-betrayal",
      "prompt": "Which two terms name a hospital failing to be the safe place it's supposed to be — one for the patient's experience, one for the institution's failure?",
      "explanation": "Mirrors the situational-vulnerability/undue-influence pair in the mechanisms cluster — this puzzle names the same kind of two-sided dynamic twice, once for the immediate encounter and once for its lasting psychological aftermath.",
      "color": "magenta",
      "targets": [
        "sanctuary trauma",
        "institutional betrayal"
      ],
      "reasons": {
        "sanctuary trauma": "The patient's side: a place expected to be protective becomes the source of harm instead.",
        "institutional betrayal": "The institution's side: a violation of trust by the very institution someone depended on."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The Accretive Health Scandal",
    "summary": "A revenue-cycle vendor collected debts at the hospital bedside — the mechanism, the laws it broke, the accountability that followed, and why the story doesn't actually end there.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Between 2010 and 2012, a Chicago-based vendor called Accretive Health embedded its own staff inside two Minnesota hospital systems to pressure patients for payment at the moment they were least able to refuse — mid-crisis, in pain, alone. What began as a business practice became a legal and political reckoning that ran through federal privacy law, emergency-care law, state consumer-protection law, a state attorney general's investigation, a U.S. Senate hearing, and a multimillion-dollar settlement.\n\nThe reckoning didn't start with regulators. In March 2011, three Fairview doctors complained that the tactics were driving patients away; a top Accretive executive dismissed it as \"country club talk.\" It took external investigation — Minnesota's attorney general, then a U.S. Senate hearing — to do anything with that warning. And even then, the resulting settlement was modest enough that Accretive's incoming CEO was paid nearly nine times as much in his first year alone.\n\nAt its core, this is a bioethics case. The Belmont Report — the 1979 document that still defines American research ethics — names two conditions that corrupt voluntary consent: situational vulnerability, a temporary state produced by pain, undress, isolation, or medication rather than a fixed trait of the person, and undue influence, an inducement that becomes improper specifically because the person receiving it is vulnerable. Belmont wrote that definition for research subjects. Accretive's collectors met both conditions at the hospital bedside and built a business model out of it. EMTALA's guarantee of emergency care regardless of ability to pay — often described as codifying medicine's own duty not to abandon a patient in crisis — is the legal answer to exactly that vulnerability.\n\nThis puzzle traces four things: the mechanism the company built on that vulnerability; the different bodies of law one act of bedside collection ran into at once; how far each accountability effort — investigation, hearing, settlement — actually reached; and the harm that outlasted the billing dispute itself, when patients learned to fear returning for care they needed.\n\nNone of this ends where it looks like it should. The reckoning was aimed at one company's tactic, in one state, for a period of years — not at the underlying business of stationing collection staff inside a hospital's own intake process. Accretive was renamed R1 RCM in 2017; it now serves over 1,000 hospitals and health systems nationwide and was taken private in 2024 for $8.9 billion. R1 still places its own employees at hospital registration desks today, collecting copays and known balances at check-in — a step every patient has to clear before being seen. That's narrower than what Accretive did: without a fixed checkpoint to rely on, its own collectors followed patients into treatment areas themselves, the way Deb Waldin's found her in her own ER bay. There's no need to chase anyone once the gate itself does that work. There's no evidence anyone still follows patients into treatment areas that way, but federal regulators were still issuing warnings about revenue-cycle firms' collection abuses as recently as October 2024. The company's name changed. So did the method — from pursuit to a checkpoint."
    }
  },
  "provenance": {
    "collaboration": "aiPrimary",
    "contributors": [
      {
        "name": "Claude Code (Sonnet 5)",
        "reasoning": "high"
      },
      {
        "name": "John Majerus",
        "kind": "human"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "accretive-health-scandal",
      "puzzleRevision": "fnv1a32:be837dbe",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:bedside payment demand": {
          "x": 596.82,
          "y": 170.64,
          "pinned": false
        },
        "term:Accretive Secret Sauce": {
          "x": 571.2,
          "y": 355.44,
          "pinned": false
        },
        "term:embedded collectors": {
          "x": 431.24,
          "y": 233.44,
          "pinned": false
        },
        "term:'deadbeats' internal culture": {
          "x": 454.49,
          "y": 23,
          "pinned": false
        },
        "term:situational vulnerability": {
          "x": 831.11,
          "y": 85,
          "pinned": false
        },
        "term:undue influence": {
          "x": 668.69,
          "y": 23,
          "pinned": false
        },
        "term:EMTALA": {
          "x": 40.9,
          "y": 155.61,
          "pinned": false
        },
        "term:HIPAA business associate": {
          "x": 122.39,
          "y": 272.32,
          "pinned": false
        },
        "term:Minnesota debt-collection": {
          "x": 100.75,
          "y": 23,
          "pinned": false
        },
        "term:state settlement": {
          "x": 250.32,
          "y": 432.12,
          "pinned": false
        },
        "term:Senate HELP hearing": {
          "x": 408.39,
          "y": 425.26,
          "pinned": false
        },
        "term:Swanson's AG report": {
          "x": 213.68,
          "y": 586.04,
          "pinned": false
        },
        "term:care avoidance": {
          "x": 737.17,
          "y": 459.17,
          "pinned": false
        },
        "term:financial toxicity": {
          "x": 881.3,
          "y": 424.36,
          "pinned": false
        },
        "term:delayed emergency care": {
          "x": 543.38,
          "y": 539.96,
          "pinned": false
        },
        "term:sanctuary trauma": {
          "x": 701.04,
          "y": 597,
          "pinned": false
        },
        "term:institutional betrayal": {
          "x": 868.7,
          "y": 597,
          "pinned": false
        },
        "term:business-associate status": {
          "x": 272.02,
          "y": 136.1,
          "pinned": false
        },
        "term:enforcement precedent": {
          "x": 88.15,
          "y": 458.93,
          "pinned": false
        },
        "term:operating ban": {
          "x": 299,
          "y": 301.62,
          "pinned": false
        },
        "term:coercive payment encounter": {
          "x": 761.9,
          "y": 281.8,
          "pinned": false
        },
        "term:the hearing's fear": {
          "x": 378.02,
          "y": 594.08,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4668.05,
        "score": 4668.052117687479
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:47:34.315Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "accretive-health-scandal",
      "puzzleRevision": "fnv1a32:be837dbe",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 597.29,
          "pinned": false
        },
        "cluster:1": {
          "x": 880.82,
          "y": 398,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 198.71,
          "pinned": false
        },
        "cluster:3": {
          "x": 169.18,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:business-associate status": {
          "x": 799.08,
          "y": 593.81,
          "pinned": false
        },
        "term:enforcement precedent": {
          "x": 666.14,
          "y": 335.13,
          "pinned": false
        },
        "term:operating ban": {
          "x": 610,
          "y": 398,
          "pinned": false
        },
        "term:coercive payment encounter": {
          "x": 443.25,
          "y": 401.48,
          "pinned": false
        },
        "term:the hearing's fear": {
          "x": 402.24,
          "y": 353.51,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "bedside payment demand",
          "Accretive Secret Sauce",
          "embedded collectors",
          "'deadbeats' internal culture",
          "situational vulnerability",
          "undue influence"
        ],
        "cluster:1": [
          "EMTALA",
          "HIPAA business associate",
          "Minnesota debt-collection"
        ],
        "cluster:2": [
          "state settlement",
          "Senate HELP hearing",
          "Swanson's AG report"
        ],
        "cluster:3": [
          "care avoidance",
          "financial toxicity",
          "delayed emergency care",
          "sanctuary trauma",
          "institutional betrayal"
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
        "totalLength": 825.0476519834904
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:47:36.421Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "accretive-health-scandal",
      "puzzleRevision": "fnv1a32:be837dbe",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:bedside payment demand": {
          "x": 209.5,
          "y": 218.59
        },
        "term:Accretive Secret Sauce": {
          "x": 370.39,
          "y": 22
        },
        "term:embedded collectors": {
          "x": 493.04,
          "y": 143.4
        },
        "term:'deadbeats' internal culture": {
          "x": 138.6,
          "y": 22
        },
        "term:situational vulnerability": {
          "x": 701.63,
          "y": 22
        },
        "term:undue influence": {
          "x": 287.31,
          "y": 126.27
        },
        "term:EMTALA": {
          "x": 752.88,
          "y": 438.07
        },
        "term:HIPAA business associate": {
          "x": 864.4,
          "y": 111
        },
        "term:Minnesota debt-collection": {
          "x": 661.12,
          "y": 241.45
        },
        "term:state settlement": {
          "x": 789.43,
          "y": 598
        },
        "term:Senate HELP hearing": {
          "x": 431.34,
          "y": 461.57
        },
        "term:Swanson's AG report": {
          "x": 636.19,
          "y": 598
        },
        "term:care avoidance": {
          "x": 289.44,
          "y": 376.66
        },
        "term:financial toxicity": {
          "x": 474.67,
          "y": 411.12
        },
        "term:delayed emergency care": {
          "x": 320.51,
          "y": 500.12
        },
        "term:sanctuary trauma": {
          "x": 84.18,
          "y": 367.52
        },
        "term:institutional betrayal": {
          "x": 89.3,
          "y": 487.99
        },
        "term:business-associate status": {
          "x": 606.86,
          "y": 192.34
        },
        "term:enforcement precedent": {
          "x": 873.85,
          "y": 344.03
        },
        "term:operating ban": {
          "x": 533.48,
          "y": 345.67
        },
        "term:coercive payment encounter": {
          "x": 400.94,
          "y": 278.72
        },
        "term:the hearing's fear": {
          "x": 479.89,
          "y": 598
        },
        "cluster:0": {
          "x": 482.66,
          "y": 90.11
        },
        "cluster:1": {
          "x": 756.03,
          "y": 297.07
        },
        "cluster:2": {
          "x": 586.24,
          "y": 528.59
        },
        "cluster:3": {
          "x": 213.61,
          "y": 420.87
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:47:38.583Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:47:31.879Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
