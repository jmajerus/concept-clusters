// Generated from content/puzzles/disinfo-affect-and-inoculation.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "disinfo-affect-and-inoculation",
  "title": "Why Falsehoods Stick — Emotional Targeting, Fact Resistance, and Inoculation",
  "category": "media-information-literacy",
  "subcategories": {
    "media-information-literacy": "propaganda-disinformation"
  },
  "info": {
    "text": "How digital campaigns profile and optimize public emotion, why identity-based reasoning and belief echoes resist debunking, how psychological inoculation builds preemptive immunity, and what democratic tradeoffs arise in governing disinformation.",
    "citations": [
      {
        "title": "Optimising Emotions, Incubating Falsehoods: How to Protect the Global Civic Body from Disinformation and Misinformation",
        "author": "Vian Bakir & Andrew McStay",
        "publisher": "Palgrave Macmillan",
        "year": "2022",
        "pages": "Ch. 5, Ch. 6, & Ch. 8",
        "url": "https://doi.org/10.1007/978-3-031-13551-4_6"
      },
      {
        "title": "Reality Lost: Markets of Attention, Misinformation and Manipulation",
        "author": "Vincent F. Hendricks & Mads Vestergaard",
        "publisher": "Springer",
        "year": "2018",
        "pages": "Ch. 4.6 ('Rumors, Belief Echoes, and Fact Checking') & Ch. 5.1–5.4"
      },
      {
        "title": "The Psychology of Fake News: Accepting, Sharing, and Correcting Misinformation",
        "author": "Sander van der Linden & Jon Roozenbeek (eds. Rainer Greifeneder, Mariela E. Jaffé, Eryn J. Newman & Norbert Schwarz)",
        "publisher": "Routledge",
        "year": "2020",
        "pages": "Ch. 9 ('Psychological inoculation against fake news')"
      },
      {
        "title": "Why do people share fake news? A sociotechnical model of media effects",
        "author": "Alice E. Marwick",
        "publisher": "Georgetown University Law Center",
        "year": "2018",
        "pages": "Georgetown Law Technology Review 2(2), pp. 474–512"
      },
      {
        "title": "The Philosophy of Online Manipulation",
        "author": "Fleur Jongepier & Michael Klenk (eds.)",
        "publisher": "Routledge",
        "year": "2022",
        "pages": "Ch. 8 & Ch. 16"
      },
      {
        "title": "Democracy and Fake News: Information Manipulation and Post-Truth Politics",
        "author": "Serena Giusti & Elisa Piras (eds.)",
        "publisher": "Routledge",
        "year": "2020",
        "pages": "Ch. 16 ('The EU Code of Practice on Disinformation and the risk of the privatisation of censorship')"
      }
    ]
  },
  "clusters": [
    {
      "id": "affective-targeting",
      "name": "Datafied Emotion and Microtargeting",
      "color": "teal",
      "fact": "Data-driven campaigns combine voter files, commercial brokers, and sentiment analytics to profile and optimize emotional arousal, tailoring messages designed to bypass deliberation.",
      "terms": [
        "political microtargeting",
        "emotional profiling",
        "affective optimization",
        "fear appeal",
        "computational politics"
      ],
      "seeds": [
        "political microtargeting",
        "emotional profiling"
      ],
      "termInfo": {
        "affective optimization": "Continuously testing and tuning digital messages, interfaces, or feeds to amplify, dampen, or steer public emotion for engagement or political persuasion.",
        "computational politics": "The use of big-data analytics, machine-learning clustering, and automated A/B testing to segment electorates and steer citizen-political communication at scale.",
        "emotional profiling": "Automated processing of behavioral, social, or transactional data to infer a person's emotional vulnerabilities, moods, and persuasive triggers.",
        "fear appeal": {
          "text": "A persuasive or deceptive message designed to arouse acute anxiety or threat—such as false alarmist warnings—to mobilize or deter a targeted group.",
          "links": [
            {
              "href": "wiki:Appeal to fear"
            }
          ]
        },
        "political microtargeting": {
          "text": "Tailoring distinct political messages to narrow voter segments based on specific personal, behavioral, or psychological traits inferred from combined data sets.",
          "links": [
            {
              "href": "wiki:Microtargeting"
            }
          ]
        }
      },
      "info": {
        "text": "How digital political campaigns collect personal data, infer affective states, and tailor emotionally charged messages to narrow audience segments.",
        "links": [
          {
            "href": "wiki:Microtargeting"
          }
        ]
      }
    },
    {
      "id": "fact-resistance",
      "name": "Identity and Fact Resistance",
      "color": "blue",
      "fact": "False narratives survive fact-checking because people filter sources to protect identity, retain emotional residue after debunking, and share tribal claims as social loyalty.",
      "terms": [
        "motivated reasoning",
        "truthiness",
        "belief echo",
        "blue lie",
        "identity-based sharing",
        "selection bias"
      ],
      "seeds": [
        "motivated reasoning",
        "truthiness"
      ],
      "termInfo": {
        "belief echo": "Emily Thorson's term for the lingering negative attitude toward a person or topic that persists even after the underlying rumor or scandal has been thoroughly debunked.",
        "blue lie": "A falsehood told—or tolerated when exposed—out of loyalty to an in-group against perceived enemies, strengthening internal solidarity at the expense of shared truth.",
        "identity-based sharing": "Alice Marwick's observation that people frequently share partisan or false stories to perform group identity and signal belonging rather than because they mistook the claim for verified news.",
        "motivated reasoning": {
          "text": "Starting from an identity-protected conclusion and working backward—accepting congenial claims while discounting inconvenient facts like a defense lawyer rather than a neutral investigator.",
          "links": [
            {
              "href": "wiki:Motivated reasoning"
            }
          ]
        },
        "selection bias": {
          "text": "Choosing news outlets and information channels that match existing political convictions in order to avoid the discomfort of cognitive dissonance.",
          "links": [
            {
              "href": "wiki:Selective exposure theory"
            }
          ]
        },
        "truthiness": {
          "text": "Accepting a claim because it feels true in the gut rather than because factual evidence supports it—coined by Stephen Colbert and linked to intuition-driven judgment.",
          "links": [
            {
              "href": "wiki:Truthiness"
            }
          ]
        }
      },
      "info": {
        "text": "Cognitive, affective, and social-identity mechanisms that make false narratives durable even in the presence of accurate corrections.",
        "links": [
          {
            "href": "wiki:Motivated reasoning"
          }
        ]
      }
    },
    {
      "id": "psychological-inoculation",
      "name": "Psychological Inoculation (Prebunking)",
      "color": "amber",
      "fact": "Borrowing from immunology, psychological inoculation builds cognitive resistance before exposure by pairing a warning of manipulation with weakened, preemptively refuted examples.",
      "terms": [
        "forewarning threat",
        "refutational preemption",
        "active inoculation",
        "technique-based prebunking",
        "therapeutic inoculation"
      ],
      "seeds": [
        "forewarning threat",
        "refutational preemption"
      ],
      "termInfo": {
        "active inoculation": "Experiential prebunking—such as playing the Bad News game—in which learners generate weakened manipulation tactics themselves rather than passively reading warnings.",
        "forewarning threat": "The affective first component of William McGuire's inoculation model: alerting people that manipulative actors may try to mislead them, activating motivation to defend their judgment.",
        "refutational preemption": "The cognitive second component of inoculation: presenting a weakened dose of a misleading argument alongside its refutation so people practice counterarguing in advance.",
        "technique-based prebunking": "Broad-spectrum inoculation that trains audiences to spot recurring manipulation strategies—such as impersonation, emotional bait, polarization, and discrediting—across unseen topics.",
        "therapeutic inoculation": "Applying inoculation messages to audiences who already hold divergent or skeptical prior attitudes, helping stabilize or update belief without triggering backfire."
      },
      "info": {
        "text": "Preemptive psychological interventions ('prebunking') designed to build mental resistance before deceptive narratives land.",
        "links": [
          {
            "href": "wiki:Inoculation theory"
          }
        ]
      }
    },
    {
      "id": "governance-tradeoffs",
      "name": "Countermeasure and Governance Tradeoffs",
      "color": "magenta",
      "fact": "Institutional responses to online disinformation range from voluntary industry codes and recommender audits to punitive speech laws, each carrying sharp tradeoffs for democratic freedom.",
      "terms": [
        "platform self-regulation",
        "algorithmic transparency",
        "coercive rumor law",
        "privatized censorship"
      ],
      "seeds": [
        "platform self-regulation",
        "algorithmic transparency"
      ],
      "termInfo": {
        "algorithmic transparency": {
          "text": "Regulatory obligations—such as under the EU Digital Services Act—requiring major platforms to explain recommender ranking, audit systemic risks, and offer non-profiling feeds.",
          "links": [
            {
              "href": "wiki:Algorithmic transparency"
            }
          ]
        },
        "coercive rumor law": "Statutes that criminalize spreading vaguely defined 'false information' or 'rumors' online, frequently used by authoritarian states to jail critics and suppress independent journalism.",
        "platform self-regulation": "Voluntary industry frameworks—such as the 2018 EU Code of Practice on Disinformation—in which tech platforms and advertisers commit to transparency standards without binding statutory penalties.",
        "privatized censorship": "The free-speech hazard—highlighted by human rights critics of rapid takedown laws like Germany's NetzDG—of pressuring private tech companies under steep fines to delete lawful speech preemptively."
      },
      "info": {
        "text": "Policy, regulatory, and self-regulatory strategies for countering online disinformation alongside their risks to free expression.",
        "links": [
          {
            "href": "wiki:Content moderation"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "emotional-contagion",
      "term": "emotional contagion",
      "clusters": [
        0,
        1
      ],
      "fact": "Affectively optimized messages spread through emotional contagion across social networks, lowering critical reflection and accelerating identity-protective sharing.",
      "info": {
        "text": "The tendency for emotional states such as fear, anger, or indignation to pass rapidly across social groups, amplifying impulsive sharing over verification.",
        "links": [
          {
            "href": "wiki:Emotional contagion"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "affective optimization",
        "identity-based sharing"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "false-balance",
      "term": "false balance",
      "clusters": [
        1,
        2
      ],
      "fact": "Presenting sticky misinformation alongside factual consensus in false balance neutralizes factual updating, whereas pairing facts with forewarning and refutational preemption preserves belief accuracy.",
      "info": {
        "text": "Presenting a misleading or fringe claim alongside well-established consensus as if both sides held equal weight—allowing sticky falsehoods to cancel out factual evidence.",
        "links": [
          {
            "href": "wiki:False balance"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "belief echo",
        "refutational preemption"
      ]
    },
    {
      "id": "economics-of-emotion",
      "term": "economics of emotion",
      "clusters": [
        0,
        3
      ],
      "fact": "Bakir and McStay argue that platform business models built on the economics of emotion simultaneously drive affective targeting and limit governance reforms that leave those incentives intact.",
      "info": "The commercial platform architecture that monetizes user attention and personal data by systematically profiling, amplifying, and optimizing emotional arousal online.",
      "relationKind": "foundation",
      "idealTerms": [
        "affective optimization",
        "algorithmic transparency"
      ]
    }
  ],
  "lenses": [
    {
      "id": "mcguire-two-components",
      "prompt": "Which two components form the foundational mechanism of William McGuire's inoculation model—one activating affective vigilance and the other modeling counterarguments in advance?",
      "explanation": "William McGuire's classical inoculation model rests on exactly two internal components: forewarning threat (the affective trigger motivating belief defense) and refutational preemption (the cognitive weakened dose plus counterargument). Active inoculation, technique-based prebunking, and therapeutic inoculation are modern extensions of how and to whom inoculation is delivered.",
      "label": "Core inoculation components",
      "targets": [
        "forewarning threat",
        "refutational preemption"
      ],
      "reasons": {
        "forewarning threat": "Supplies the affective basis by alerting recipients that someone may try to manipulate their views.",
        "refutational preemption": "Supplies the cognitive basis by exposing recipients to a weakened deceptive argument paired with its refutation."
      }
    },
    {
      "id": "post-debunk-persistence",
      "prompt": "Which two concepts specifically describe cases where a falsehood continues to shape attitudes or command group loyalty even after it is debunked or recognized as untrue?",
      "explanation": "Belief echoes and blue lies specifically explain how falsehoods retain influence or group support even after they are exposed or recognized as untrue: belief echoes leave lingering affective damage after debunking, while blue lies are told or applauded as loyal weapons for an in-group. Selection bias filters sources beforehand, while motivated reasoning and truthiness rationalize away doubt rather than embracing a known falsehood.",
      "label": "Persistence despite exposure",
      "targets": [
        "belief echo",
        "blue lie"
      ],
      "reasons": {
        "belief echo": "Named by Emily Thorson for the lingering reputational damage a rumor leaves behind even after thorough fact-checking.",
        "blue lie": "A falsehood told or excused out of tribal loyalty against perceived enemies even when members recognize it is untrue."
      }
    },
    {
      "id": "modern-inoculation-extensions",
      "prompt": "Which three extensions adapt classical inoculation theory—originally built around passive essays on non-controversial truisms—to polarized, fast-moving online disinformation?",
      "explanation": "Active inoculation, technique-based prebunking, and therapeutic inoculation extend classical inoculation beyond passive essays about uncontroversial cultural truisms—letting learners practice tactics experientially, generalizing across unseen topics, and working effectively even with polarized prior beliefs.",
      "label": "Modern inoculation extensions",
      "targets": [
        "active inoculation",
        "technique-based prebunking",
        "therapeutic inoculation"
      ],
      "reasons": {
        "active inoculation": "Shifts learners from passive reading to actively generating weakened manipulation examples in simulations like Bad News.",
        "technique-based prebunking": "Generalizes resistance from one specific rumor to recurring manipulation strategies across unseen topics.",
        "therapeutic inoculation": "Extends protection beyond neutral truisms to audiences who already hold divergent or skeptical prior attitudes."
      }
    },
    {
      "id": "free-expression-hazards",
      "prompt": "Which two governance concepts name responses that directly risk chilling lawful speech, enabling state crackdowns on journalists, or outsourcing speech bans to risk-averse tech platforms?",
      "explanation": "Coercive rumor laws and privatized censorship both endanger democratic free expression—either by empowering states to criminalize critical journalism directly or by pressuring private platforms under steep fines to over-delete lawful speech. Platform self-regulation relies on voluntary commitments, and algorithmic transparency focuses on disclosure and non-profiling feed choices rather than speech bans.",
      "label": "Free-expression hazards",
      "targets": [
        "coercive rumor law",
        "privatized censorship"
      ],
      "reasons": {
        "coercive rumor law": "Criminalizes vaguely defined 'false information', frequently abused by states to silence independent reporting.",
        "privatized censorship": "Pressures private platforms with tight deadlines and heavy fines to delete lawful speech preemptively."
      }
    },
    {
      "id": "platform-level-emotion-and-governance",
      "prompt": "Which concepts directly govern or monetize how digital platforms rank feeds, optimize user emotion, and enforce content rules at the platform-system level—rather than individual cognitive responses, electoral ad tactics, or state criminal speech laws?",
      "explanation": "Affective optimization, platform self-regulation, algorithmic transparency, privatized censorship, and the economics of emotion all operate at the platform-system level—shaping how digital intermediaries monetize feeling, tune feeds, and enforce or disclose moderation rules. Political microtargeting and fear appeals are campaign tactics, coercive rumor laws are state criminal statutes against speakers, and fact-resistance or inoculation terms operate at the individual psychological level.",
      "label": "Platform-level systems & rules",
      "targets": [
        "affective optimization",
        "platform self-regulation",
        "algorithmic transparency",
        "privatized censorship",
        "economics of emotion"
      ],
      "reasons": {
        "affective optimization": "Platform-level tuning of interfaces and feeds to amplify, dampen, or steer emotional arousal for engagement.",
        "algorithmic transparency": "Statutory rules governing how platforms disclose recommender ranking, audit systemic risks, and offer non-profiling feeds.",
        "economics of emotion": "The commercial platform business model that monetizes attention by profiling and optimizing emotional arousal.",
        "platform self-regulation": "Voluntary industry codes under which tech platforms commit to disinformation policy transparency.",
        "privatized censorship": "Platform-level preemptive over-removal of lawful speech driven by tight statutory takedown deadlines and steep fines."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "media-literacy",
        "reason": "Pair these affective targeting, belief-echo, and inoculation concepts with cognitive fluency effects such as the illusory truth effect and continued influence effect."
      },
      {
        "id": "law-speech-boundaries",
        "reason": "Examine the constitutional and legal boundaries governing state regulation of speech alongside the governance tradeoffs mapped here."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Emotional Targeting, Fact Resistance, and Preemptive Defense",
    "summary": "An orientation to how digital campaigns profile and optimize emotion, why identity-based reasoning and belief echoes resist debunking, how psychological inoculation builds preemptive immunity, and what free-speech tradeoffs govern institutional responses.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Why do debunked rumors keep shaping political attitudes long after fact-checkers publish the truth? Early communication models treated audiences as passive receivers fooled simply by a lack of accurate information—the outdated \"magic bullet\" view that Alice Marwick critiques. Contemporary disinformation research shows instead that campaigns exploit datafied emotion and social identity, which is why durable countermeasures must intervene before falsehoods take root while guarding democratic free expression.\r\n\r\n## Datafied Emotion and Political Microtargeting\r\n\r\nIn the 1940s, Paul Lazarsfeld and colleagues noted that skilled face-to-face canvassers outperformed mass radio because they could read emotional cues and tailor arguments on the spot. Modern **computational politics** attempts to scale that personalization digitally by merging voter files, commercial data brokers, and machine-learning clustering. Through **emotional profiling**, platforms and campaigners infer affective vulnerabilities and run **political microtargeting**—delivering tailored messages such as a deceptive **fear appeal** (as when a Dutch party in 2018 targeted immigrant SIM-card users with a forged rival ad to alarm its own base) via continuous **affective optimization**. Importantly, researchers remain divided on how large microtargeting's direct electoral effects are: Kalla and Broockman's (2018) meta-analysis found near-zero average persuasion in general elections, whereas targeted issue cross-pressure studies find modest shifts in specific segments—making microtargeting neither an omnipotent mind-control ray nor harmless noise (Bakir & McStay, Ch. 6).\r\n\r\n## Why Audiences Resist Correction\r\n\r\nEven without surgical targeting, emotionally charged narratives travel rapidly through **emotional contagion** and lock into identity. To avoid cognitive dissonance, citizens practice **selection bias**, picking congenial media outlets before inconvenient facts arrive. When contradictions do get through, **motivated reasoning** works backward from fixed convictions to dismiss unwelcome evidence, while **truthiness** rewards claims that feel right in the gut. In deeply polarized settings, people also engage in **identity-based sharing** to signal group belonging rather than factual endorsement, and even tolerate or repeat a **blue lie**—a falsehood told on behalf of one's tribe against perceived enemies (Hendricks & Vestergaard, Ch. 5). Even when a smear is conclusively falsified, Emily Thorson's research shows it leaves behind a **belief echo**: a lingering negative impression that fact-checking alone struggles to erase.\r\n\r\n## Psychological Inoculation (Prebunking)\r\n\r\nBecause producing falsehoods is far cheaper than debunking them after the fact, psychologists returned to William McGuire's 1960s **inoculation theory**. Like a vaccine, inoculation builds cognitive immunity in two stages: a **forewarning threat** alerting people that manipulators will try to mislead them, paired with **refutational preemption**—a weakened dose of a deceptive argument together with its counterargument.\r\n\r\n::: {.sidebar .example}\r\n**Why False Balance Fails and Inoculation Holds:** In a controlled experiment with 2,167 U.S. adults, van der Linden and colleagues tested the 97% climate consensus against the misleading Oregon Petition. Showing consensus facts alone raised perceived consensus strongly (*d* = 1.23), while placing the petition side by side in **false balance** let sticky misinformation completely neutralize the facts (*d* = 0.04). Adding a warning (*d* = 0.33) or full inoculation (*d* = 0.75) preserved most of the factual shift across the political spectrum—demonstrating **therapeutic inoculation** even among skeptical audiences (van der Linden & Roozenbeek, Ch. 9).\r\n:::\r\n\r\nTo scale beyond debunking one topic at a time, researchers developed **active inoculation** and **technique-based prebunking**. In interactive simulations like the *Bad News* game, players step into a propagandist's shoes and practice six recurring tactics—impersonation, emotional bait, polarization, conspiracy framing, discrediting critics, and trolling—building broad-spectrum resistance against unseen falsehoods.\r\n\r\n## Institutional Countermeasures and Free-Speech Tradeoffs\r\n\r\nAt the societal level, governments and platforms face sharp democratic dilemmas (Bakir & McStay, Ch. 8). Voluntary **platform self-regulation**, such as the 2018 EU Code of Practice on Disinformation, improved policy disclosure but struggled with uneven enforcement. Binding **algorithmic transparency** frameworks—exemplified by the EU Digital Services Act—require major platforms to explain recommender systems, audit systemic risks, and offer non-profiling feeds. By contrast, a **coercive rumor law** criminalizing vaguely defined \"false news\" is routinely weaponized by authoritarian regimes to arrest journalists, while short-deadline takedown mandates backed by massive fines (such as Germany's NetzDG) risk **privatized censorship** as private platforms delete lawful speech to avoid liability.\r\n\r\n::: {.note .insight}\r\n**Key Takeaway:** Fact-checking, prebunking, and speech laws all operate downstream if the underlying **economics of emotion**—a platform business model that profits from profiling and amplifying outrage—remains unchanged.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity (Gemini 4 Neon)",
        "kind": "generative",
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
      "puzzleId": "disinfo-affect-and-inoculation",
      "puzzleRevision": "fnv1a32:32513efc",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:political microtargeting": {
          "x": 701.4,
          "y": 642,
          "pinned": false
        },
        "term:emotional profiling": {
          "x": 885.2,
          "y": 642,
          "pinned": false
        },
        "term:affective optimization": {
          "x": 602.34,
          "y": 476.67,
          "pinned": false
        },
        "term:fear appeal": {
          "x": 525.17,
          "y": 643,
          "pinned": true
        },
        "term:computational politics": {
          "x": 809.18,
          "y": 482.34,
          "pinned": false
        },
        "term:motivated reasoning": {
          "x": 953.15,
          "y": 188.83,
          "pinned": false
        },
        "term:truthiness": {
          "x": 961.17,
          "y": 327.96,
          "pinned": false
        },
        "term:belief echo": {
          "x": 744.78,
          "y": 159.76,
          "pinned": false
        },
        "term:blue lie": {
          "x": 864.04,
          "y": 90.23,
          "pinned": false
        },
        "term:identity-based sharing": {
          "x": 812.23,
          "y": 295.8,
          "pinned": false
        },
        "term:selection bias": {
          "x": 968.9,
          "y": 38,
          "pinned": false
        },
        "term:forewarning threat": {
          "x": 492.91,
          "y": 219.97,
          "pinned": false
        },
        "term:refutational preemption": {
          "x": 608.53,
          "y": 85.76,
          "pinned": false
        },
        "term:active inoculation": {
          "x": 457.07,
          "y": 377.33,
          "pinned": false
        },
        "term:technique-based prebunking": {
          "x": 306.53,
          "y": 228.68,
          "pinned": false
        },
        "term:therapeutic inoculation": {
          "x": 417.45,
          "y": 59.45,
          "pinned": false
        },
        "term:platform self-regulation": {
          "x": 122.6,
          "y": 547.51,
          "pinned": false
        },
        "term:algorithmic transparency": {
          "x": 285.6,
          "y": 433.1,
          "pinned": false
        },
        "term:coercive rumor law": {
          "x": 286.67,
          "y": 622.18,
          "pinned": false
        },
        "term:privatized censorship": {
          "x": 113.15,
          "y": 354.27,
          "pinned": false
        },
        "term:emotional contagion": {
          "x": 617.18,
          "y": 345.68,
          "pinned": true
        },
        "term:false balance": {
          "x": 762.77,
          "y": 38,
          "pinned": false
        },
        "term:economics of emotion": {
          "x": 435.29,
          "y": 544.49,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4516.03,
        "score": 4516.029646164042
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:21:51.446Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "disinfo-affect-and-inoculation",
      "puzzleRevision": "fnv1a32:32513efc",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 177.83,
          "y": 280.02,
          "pinned": false
        },
        "cluster:1": {
          "x": 882.17,
          "y": 415.98,
          "pinned": false
        },
        "cluster:2": {
          "x": 384.13,
          "y": 512.12,
          "pinned": false
        },
        "cluster:3": {
          "x": 675.87,
          "y": 183.88,
          "pinned": false
        }
      },
      "bridges": {
        "term:emotional contagion": {
          "x": 510.2,
          "y": 328.2,
          "pinned": false
        },
        "term:false balance": {
          "x": 622.43,
          "y": 438.18,
          "pinned": false
        },
        "term:economics of emotion": {
          "x": 452.72,
          "y": 242.66,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "political microtargeting",
          "emotional profiling",
          "affective optimization",
          "fear appeal",
          "computational politics"
        ],
        "cluster:1": [
          "motivated reasoning",
          "truthiness",
          "belief echo",
          "blue lie",
          "identity-based sharing",
          "selection bias"
        ],
        "cluster:2": [
          "forewarning threat",
          "refutational preemption",
          "active inoculation",
          "technique-based prebunking",
          "therapeutic inoculation"
        ],
        "cluster:3": [
          "platform self-regulation",
          "algorithmic transparency",
          "coercive rumor law",
          "privatized censorship"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "fear appeal",
          "computational politics",
          "political microtargeting",
          "affective optimization",
          "emotional profiling"
        ],
        "cluster:1": [
          "truthiness",
          "identity-based sharing",
          "belief echo",
          "motivated reasoning",
          "selection bias",
          "blue lie"
        ],
        "cluster:2": [
          "active inoculation",
          "refutational preemption",
          "technique-based prebunking",
          "therapeutic inoculation",
          "forewarning threat"
        ],
        "cluster:3": [
          "privatized censorship",
          "platform self-regulation",
          "algorithmic transparency",
          "coercive rumor law"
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
        "totalLength": 1253.6048022176842
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:21:34.581Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "disinfo-affect-and-inoculation",
      "puzzleRevision": "fnv1a32:32513efc",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:political microtargeting": {
          "x": 508.43,
          "y": 104.24
        },
        "term:emotional profiling": {
          "x": 189.26,
          "y": 157.88
        },
        "term:affective optimization": {
          "x": 380.46,
          "y": 159.23
        },
        "term:fear appeal": {
          "x": 79.65,
          "y": 91.47
        },
        "term:computational politics": {
          "x": 512.81,
          "y": 33.99
        },
        "term:motivated reasoning": {
          "x": 830.65,
          "y": 294.19
        },
        "term:truthiness": {
          "x": 983.5,
          "y": 75.89
        },
        "term:belief echo": {
          "x": 980.35,
          "y": 324.11
        },
        "term:blue lie": {
          "x": 672.07,
          "y": 297.61
        },
        "term:identity-based sharing": {
          "x": 714.96,
          "y": 73.87
        },
        "term:selection bias": {
          "x": 893.37,
          "y": 37
        },
        "term:forewarning threat": {
          "x": 649.52,
          "y": 419.32
        },
        "term:refutational preemption": {
          "x": 803.9,
          "y": 473.66
        },
        "term:active inoculation": {
          "x": 546.65,
          "y": 481.74
        },
        "term:technique-based prebunking": {
          "x": 919.07,
          "y": 538.47
        },
        "term:therapeutic inoculation": {
          "x": 470.93,
          "y": 588.9
        },
        "term:platform self-regulation": {
          "x": 115.59,
          "y": 318.18
        },
        "term:algorithmic transparency": {
          "x": 323.7,
          "y": 373.56
        },
        "term:coercive rumor law": {
          "x": 329.28,
          "y": 527.43
        },
        "term:privatized censorship": {
          "x": 184.54,
          "y": 584.89
        },
        "term:emotional contagion": {
          "x": 577.82,
          "y": 232.35
        },
        "term:false balance": {
          "x": 861.94,
          "y": 392.28
        },
        "term:economics of emotion": {
          "x": 332.23,
          "y": 265.83
        },
        "cluster:0": {
          "x": 235.73,
          "y": 37
        },
        "cluster:1": {
          "x": 828.23,
          "y": 157.66
        },
        "cluster:2": {
          "x": 709.38,
          "y": 641.47
        },
        "cluster:3": {
          "x": 166.85,
          "y": 455.8
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T17:21:28.953Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-30T17:21:24.186Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
