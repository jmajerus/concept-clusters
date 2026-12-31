// Generated from content/puzzles/disinfo-networked-amplification.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "disinfo-networked-amplification",
  "title": "If You Make It Trend — Attention Markets, Influencer Loops, and Narrative Laundering",
  "category": "media-information-literacy",
  "subcategories": {
    "media-information-literacy": "propaganda-disinformation"
  },
  "info": {
    "text": "How commercial attention markets, influencer-algorithm-crowd feedback loops, cross-platform migration, and participatory storyworlds manufacture trending consensus online without top-down state control.",
    "citations": [
      {
        "title": "Invisible Rulers: The People Who Turn Lies into Reality",
        "author": "Renée DiResta",
        "publisher": "PublicAffairs",
        "year": "2024",
        "pages": "Ch. 2 ('If You Make It Trend, You Make It True') & Ch. 8 ('The Fantasy Industrial Complex')"
      },
      {
        "title": "Reality Lost: Markets of Attention, Misinformation and Manipulation",
        "author": "Vincent F. Hendricks & Mads Vestergaard",
        "publisher": "Springer",
        "year": "2018",
        "pages": "Ch. 1, Ch. 3, & Ch. 4.8–4.9"
      },
      {
        "title": "The Propagation of Misinformation in Social Media",
        "author": "Richard Rogers",
        "publisher": "Routledge",
        "year": "2025",
        "pages": "Ch. 1 & Ch. 4"
      },
      {
        "title": "Why do people share fake news? A sociotechnical model of media effects",
        "author": "Alice E. Marwick",
        "publisher": "Georgetown University Law Center",
        "year": "2018",
        "pages": "Georgetown Law Technology Review 2(2), pp. 474–512"
      },
      {
        "title": "Information Disorder: Toward an Interdisciplinary Framework for Research and Policy Making",
        "author": "Claire Wardle & Hossein Derakhshan",
        "publisher": "Council of Europe",
        "year": "2017",
        "url": "https://rm.coe.int/information-disorder-toward-an-interdisciplinary-framework-for-researc/168076277c"
      },
      {
        "title": "Data Voids: Where Missing Data Can Easily Be Exploited",
        "author": "Michael Golebiewski & danah boyd",
        "publisher": "Data & Society Research Institute",
        "year": "2019",
        "url": "https://datasociety.net/research-library/data-voids/"
      }
    ]
  },
  "clusters": [
    {
      "id": "attention-incentives",
      "name": "Attention Markets and Monetization",
      "color": "teal",
      "fact": "In digital attention markets, publishers profit by harvesting clicks, mimicking editorial form, and speculating on outrage rather than verifying factual claims.",
      "terms": [
        "attention economy",
        "clickbait monetization",
        "native advertising",
        "attention speculation",
        "feigned news"
      ],
      "seeds": [
        "attention economy",
        "clickbait monetization"
      ],
      "termInfo": {
        "attention economy": {
          "text": "An information-abundant environment in which human attention is the scarce commodity bought, sold, and competed for by platforms, advertisers, and political actors.",
          "links": [
            {
              "href": "wiki:Attention economy"
            }
          ]
        },
        "attention speculation": "Investing in sensational claims, symbol politics, or outrage cycles to inflate a political bubble of public focus regardless of underlying factual substance.",
        "clickbait monetization": {
          "text": "Generating ad-tech revenue from web traffic by publishing sensational or fabricated headlines designed purely to harvest clicks rather than inform readers.",
          "links": [
            {
              "href": "wiki:Clickbait"
            }
          ]
        },
        "feigned news": "Hendricks and Vestergaard's analytical term for fabricated or manipulative content that simulates journalistic layout, domain names, and tone while pursuing hidden commercial or political ends.",
        "native advertising": {
          "text": "Paid commercial or promotional content deliberately styled to match the graphic design and editorial voice of independent journalism so readers engage before noticing its commercial intent.",
          "links": [
            {
              "href": "wiki:Native advertising"
            }
          ]
        }
      },
      "info": {
        "text": "Economic structures and commercial formats that reward capturing human attention over editorial verification.",
        "links": [
          {
            "href": "wiki:Attention economy"
          }
        ]
      }
    },
    {
      "id": "bottom-up-engine",
      "name": "The Bottom-Up Amplification Triad",
      "color": "blue",
      "fact": "Networked rumors reach mass visibility from below when niche influencers spark stories, participatory crowds remix them, and engagement algorithms reward velocity as social proof.",
      "terms": [
        "niche influencer",
        "engagement algorithm",
        "participatory crowd",
        "social proof",
        "false amplification"
      ],
      "seeds": [
        "niche influencer",
        "engagement algorithm"
      ],
      "termInfo": {
        "engagement algorithm": {
          "text": "Platform ranking software that interprets sudden high-velocity likes, comments, and shares as a signal to surface content to ever wider audiences.",
          "links": [
            {
              "href": "wiki:Recommender system"
            }
          ]
        },
        "false amplification": "Artificially or coordinately inflating the visible volume around a real or fringe grievance so that it appears far more popular and urgent than it actually is.",
        "niche influencer": {
          "text": "An online opinion leader with relatable peer status and a loyal subcultural following who originates and frames narratives independently of traditional newsrooms.",
          "links": [
            {
              "href": "wiki:Influencer marketing"
            }
          ]
        },
        "participatory crowd": "Ordinary users who do not merely consume rumors passively, but actively assemble collages, hashtags, and remix videos that turn a niche claim into a collective crusade.",
        "social proof": {
          "text": "The psychological heuristic of treating high circulation, likes, and shares as evidence that a claim is credible, popular, or worth repeating.",
          "links": [
            {
              "href": "wiki:Social proof"
            }
          ]
        }
      },
      "info": {
        "text": "The bottom-up sociotechnical feedback loop connecting niche opinion leaders, active audiences, and algorithmic ranking.",
        "links": [
          {
            "href": "wiki:Viral marketing"
          }
        ]
      }
    },
    {
      "id": "laundering-migration",
      "name": "Laundering and Cross-Platform Migration",
      "color": "amber",
      "fact": "Fringe claims acquire unearned mainstream legitimacy by exploiting empty search terms, migrating across platforms with different ranking rules, and climbing secondary citation chains.",
      "terms": [
        "narrative laundering",
        "data void",
        "trading up the chain",
        "cross-platform migration",
        "editorial epistemology"
      ],
      "seeds": [
        "narrative laundering",
        "data void"
      ],
      "termInfo": {
        "cross-platform migration": "The movement of problematic narratives across distinct digital ecosystems—such as from anonymous forums to YouTube, TikTok, and mainstream social feeds—each altering how the claim is framed.",
        "data void": {
          "text": "A search query returning few or no high-quality results, allowing manipulators to pre-populate obscure keywords so curious readers and journalists find engineered propaganda first.",
          "links": [
            {
              "href": "https://datasociety.net/research-library/data-voids/"
            }
          ]
        },
        "editorial epistemology": "Richard Rogers's term for how each platform's ranking, moderation, and search defaults implicitly define which sources count as authoritative answers to serious queries.",
        "narrative laundering": "Passing a baseless or fringe claim along a daisy chain of aligned outlets—each merely 'reporting on the reporting' of the last—until readers mistake repetition for independent verification.",
        "trading up the chain": {
          "text": "Planting a provocative story on low-barrier blogs or fringe forums so slightly larger sites pick it up, eventually forcing mainstream newsrooms to cover the resulting controversy.",
          "links": [
            {
              "href": "wiki:Trading up the chain"
            }
          ]
        }
      },
      "info": {
        "text": "Pathways through which marginal narratives enter search results, cross platform boundaries, and reach mainstream reporting.",
        "links": [
          {
            "href": "wiki:Media manipulation"
          }
        ]
      }
    },
    {
      "id": "counterfeit-storyworlds",
      "name": "Participatory Storyworlds and Problematic Formats",
      "color": "magenta",
      "fact": "Online manipulation moves well beyond literal fabrications, combining true but weaponized facts, ironic memes, rapid-fire allegation floods, and immersive conspiratorial universes.",
      "terms": [
        "bespoke reality",
        "malinformation",
        "Gish gallop",
        "ambivalent irony"
      ],
      "seeds": [
        "bespoke reality",
        "malinformation"
      ],
      "termInfo": {
        "Gish gallop": {
          "text": "Overwhelming a target or fact-checker with a dense barrage of twisted statistics and decontextualized claims so numerous that point-by-point refutation becomes practically impossible.",
          "links": [
            {
              "href": "wiki:Gish gallop"
            }
          ]
        },
        "ambivalent irony": "Online meme and subcultural humor whose tone hovers between joke and sincere ideology, letting manipulators spread extreme frames while retreating behind 'it was only satire'.",
        "bespoke reality": "Renée DiResta's term for a self-contained, faction-tailored alternate narrative universe in which real people are cast as recurring villains and followers participate in a live drama.",
        "malinformation": {
          "text": "Information grounded in genuine reality—such as real leaked records, private details, or accurate biographical facts—deliberately reframed or released to inflict harm.",
          "links": [
            {
              "href": "wiki:Malinformation"
            }
          ]
        }
      },
      "info": {
        "text": "Narrative formats and rhetorical devices that spread misleading frames even without relying on a single straightforwardly false news headline.",
        "links": [
          {
            "href": "wiki:Disinformation"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "information-cascade",
      "term": "information cascade",
      "clusters": [
        0,
        1
      ],
      "fact": "Attention-market metrics and visible crowd engagement converge to trigger information cascades in which users share and accept a claim because others appear to endorse it, overriding individual judgment.",
      "info": {
        "text": "A collective dynamic in which people follow visible signals of what others are reading, liking, or sharing rather than weighing independent evidence.",
        "links": [
          {
            "href": "wiki:Information cascade"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "attention economy",
        "social proof"
      ],
      "direction": {
        "kind": "inward"
      }
    },
    {
      "id": "information-whitewashing",
      "term": "information whitewashing",
      "clusters": [
        1,
        2
      ],
      "fact": "Repeated viral circulation across influencers, crowds, and secondary outlets washes away a story's satirical or fringe origin until it is cited as established news.",
      "info": "Hendricks and Vestergaard's term for how sheer repetition across alternative and mainstream platforms strips away a fabricated or satirical story's dubious origin.",
      "relationKind": "dynamic",
      "idealTerms": [
        "participatory crowd",
        "narrative laundering"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "deep-vernacular-web",
      "term": "deep vernacular web",
      "clusters": [
        2,
        3
      ],
      "fact": "Subcultural imageboards and alt-platforms serve as the shared incubator where ironic memes and conspiratorial lore take shape before cross-platform migration carries them into mainstream feeds.",
      "info": "Fringe online subcultures—such as anonymous imageboards and partisan forums—whose native memes, in-jokes, and conspiracy lore routinely migrate upward into mainstream platforms.",
      "relationKind": "foundation",
      "idealTerms": [
        "cross-platform migration",
        "ambivalent irony"
      ]
    }
  ],
  "lenses": [
    {
      "id": "commercial-click-mimicry",
      "prompt": "Which three concepts specifically describe commercial formats or revenue models that profit by harvesting ad-driven clicks or imitating independent editorial journalism?",
      "explanation": "Clickbait monetization, native advertising, and feigned news all operate as commercial or pseudo-journalistic formats that profit from web clicks or disguise promotion as editorial reporting. Attention economy names the broader market condition of scarce focus, while attention speculation describes political hype cycles rather than click-revenue mimicry.",
      "label": "Click & editorial mimicry",
      "targets": [
        "clickbait monetization",
        "native advertising",
        "feigned news"
      ],
      "reasons": {
        "clickbait monetization": "Generates ad revenue by publishing sensational or fabricated headlines purely to capture traffic.",
        "feigned news": "Simulates journalistic branding and reporting conventions to pursue hidden commercial or political goals.",
        "native advertising": "Styles paid promotions to resemble editorial journalism so readers engage before spotting commercial intent."
      }
    },
    {
      "id": "human-triad-actors",
      "prompt": "Which two terms name human social actors—rather than automated ranking systems or collective psychological effects—who actively originate and remix rumors from below?",
      "explanation": "Niche influencers and participatory crowds are the human social actors who originate, frame, remix, and crusade around narratives inside DiResta's bottom-up triad. Engagement algorithms are automated ranking software, while social proof and information cascades describe psychological or collective effects.",
      "label": "Human bottom-up actors",
      "targets": [
        "niche influencer",
        "participatory crowd"
      ],
      "reasons": {
        "niche influencer": "A relatable subcultural opinion leader who frames and launches narratives for a loyal audience.",
        "participatory crowd": "Ordinary users who actively build collages, hashtags, and remix posts that propel a rumor outward."
      }
    },
    {
      "id": "upward-migration-pathways",
      "prompt": "Which concepts describe multi-step pathways by which a fringe or satirical claim moves across platforms or citation chains and sheds its dubious origin on the way to mainstream visibility?",
      "explanation": "Narrative laundering, trading up the chain, cross-platform migration, and information whitewashing all describe multi-step movement by which marginal claims travel across platforms or citation chains until their questionable origin disappears. A data void is a search-engine gap waiting to be exploited rather than a transfer chain, and editorial epistemology is how a single platform ranks sources.",
      "label": "Laundering & migration paths",
      "targets": [
        "narrative laundering",
        "trading up the chain",
        "cross-platform migration",
        "information whitewashing"
      ],
      "reasons": {
        "cross-platform migration": "Traces how narratives move from fringe forums into mainstream video and social ecosystems.",
        "information whitewashing": "Describes how repeated circulation across outlets washes away a story's satirical or dubious origin.",
        "narrative laundering": "Passes an unverified claim through a daisy chain of outlets each citing the last to manufacture authority.",
        "trading up the chain": "Seeds a claim on low-barrier blogs so larger outlets pick it up and pull mainstream press coverage in."
      }
    },
    {
      "id": "beyond-literal-falsehood",
      "prompt": "Which three concepts explain how online manipulators weaponize genuine facts, ironic ambiguity, or sheer allegation overload rather than relying on a single straightforwardly false headline?",
      "explanation": "Malinformation weaponizes genuine facts, ambivalent irony shields extreme messages inside ambiguous humor, and a Gish gallop overwhelms targets with a rapid barrage of twisted grains of truth. Feigned news fabricates journalism outright, and a bespoke reality encompasses an entire alternate conspiratorial universe.",
      "label": "Beyond literal falsehood",
      "targets": [
        "malinformation",
        "Gish gallop",
        "ambivalent irony"
      ],
      "reasons": {
        "Gish gallop": "Floods targets with so many twisted or decontextualized claims that point-by-point refutation stalls.",
        "ambivalent irony": "Hovers between joke and sincere ideology so extreme frames spread under plausible 'just joking' cover.",
        "malinformation": "Uses factually accurate records or private details reframed deliberately to inflict harm."
      }
    },
    {
      "id": "circulation-as-credibility",
      "prompt": "Which concepts explain how visible repetition and crowd circulation themselves manufacture an illusion of credibility or consensus, even when no new evidence is added?",
      "explanation": "Social proof, false amplification, narrative laundering, information cascades, and information whitewashing all turn sheer visible repetition—likes, shares, or chained citations—into an illusion of credibility or consensus without adding new evidence. Engagement algorithms rank feeds mechanically, and trading up the chain focuses on baiting progressively larger news outlets.",
      "label": "Circulation as credibility",
      "targets": [
        "social proof",
        "false amplification",
        "narrative laundering",
        "information cascade",
        "information whitewashing"
      ],
      "reasons": {
        "false amplification": "Inflates visible volume around a grievance so it looks far more popular than it actually is.",
        "information cascade": "Triggers users to share and credit a claim simply because visible others appear to endorse it.",
        "information whitewashing": "Washes away a claim's dubious origin through sheer multi-outlet repetition until it reads as news.",
        "narrative laundering": "Turns repeated daisy-chained citations into the appearance of independent journalistic confirmation.",
        "social proof": "Treats high engagement counts and wide sharing as a heuristic shortcut for legitimacy."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "manufacturing-consent",
        "reason": "Contrast Herman and Chomsky's top-down broadcast media filters with the bottom-up influencer, algorithm, and crowd dynamics mapped here."
      },
      {
        "id": "social-media-hygiene",
        "reason": "Pair these systemic amplification and laundering mechanics with practical personal habits for navigating social media feeds."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How Networked Amplification Manufactures Consensus",
    "summary": "An introduction to how attention markets, niche influencers, engagement algorithms, participatory crowds, data voids, and narrative laundering turn fringe claims into apparent mainstream consensus.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "For centuries, shaping mass opinion required owning printing presses, broadcast towers, or state ministries. Digital networks flipped that architecture: today a rumor with no central ministry behind it can scale from one obscure account into international headlines in days. Understanding that shift requires tracing the commercial incentives, bottom-up amplification loops, cross-platform migration paths, and participatory formats that power networked disinformation.\r\n\r\n## Attention Markets and Feigned Journalism\r\n\r\nIn an **attention economy**, information is abundant and human focus is the scarce currency sold to advertisers. Because platforms and ad networks monetize traffic rather than accuracy, **clickbait monetization** makes fabricated headlines profitable even when their creators hold no ideological commitment at all—as seen during the 2016 U.S. election, when teenagers in Veles, Macedonia earned thousands of dollars running partisan sites purely for ad clicks (Hendricks & Vestergaard, Ch. 4.8.2). Commercial media already pioneered mimicking editorial trust through **native advertising**; political and financial manipulators extend the same disguise into **feigned news**, simulating journalistic design while engaging in **attention speculation** that inflates outrage bubbles regardless of factual substance.\r\n\r\n## The Bottom-Up Amplification Triad\r\n\r\nRenée DiResta describes modern online persuasion as a three-part engine operating from below. A **niche influencer**—relatable, peer-like, and trusted inside a specific subculture—introduces or reframes a claim. A **participatory crowd** of ordinary users turns that claim into a collective mission, making collages, remix videos, and hashtag campaigns. An **engagement algorithm** reads that sudden burst of velocity as user interest and pushes the story into millions of unrelated feeds. Visible likes and shares act as **social proof**, reinforced by **false amplification** that makes a fringe grievance look far more popular than it is. Together, attention-market metrics and social proof ignite an **information cascade**: people share and credit a claim simply because everyone else appears to be talking about it.\r\n\r\n::: {.sidebar .example}\r\n**How a Tweet Became a Global Panic (2020):** In June 2020, a niche YouTube influencer (\"Amazing Polly\") posted a tweet speculating about high-priced Wayfair storage cabinets sharing human names. Ordinary users on Reddit, TikTok, and Twitter built photo collages linking cabinets to missing children under #SaveTheChildren. Recommendation algorithms detected the spike and surfaced the rumor worldwide—forcing anti-trafficking tiplines to field floods of false reports and proving DiResta's maxim: *if you make it trend, you make it true* (DiResta, Ch. 2).\r\n:::\r\n\r\n## Laundering, Data Voids, and Platform Migration\r\n\r\nViral rumors rarely stay inside one app. Through **cross-platform migration**, claims incubated inside the **deep vernacular web** (anonymous imageboards and hyperpartisan forums) jump to YouTube, TikTok, and mainstream feeds, encountering each platform's distinct **editorial epistemology**—the ranking and search defaults that decide which sources look authoritative. Manipulators deliberately seed a **data void** by inventing or co-opting an obscure search phrase with no authoritative reporting, ensuring that curious readers and journalists who search the term land straight on engineered propaganda (Golebiewski & boyd, 2019). From there, **trading up the chain** and **narrative laundering** carry the claim upward: Outlet B cites Outlet A (\"Outlet A is reporting…\"), Outlet C cites Outlet B, and sheer repetition produces **information whitewashing** that strips away the story's dubious origin.\r\n\r\n## Beyond Simple False Headlines\r\n\r\nMedia scholars warn that focusing solely on literal \"fake news\" misses how networked manipulation actually works (Marwick, 2018). **Malinformation** weaponizes genuine, factually accurate records—such as real employee biographies or private leaks—to advance hateful or deceptive frames. **Ambivalent irony** lets subcultural memes blur the line between joke and sincere propaganda so speakers can disavow intent when challenged. When targeting critics or researchers, campaigns deploy a **Gish gallop**—a rapid-fire barrage of twisted numbers and decontextualized excerpts that paralyzes rebuttal—to construct a **bespoke reality**, an immersive, multiseason conspiratorial drama in which followers harass real-world targets cast as villains.\r\n\r\n::: {.note .insight}\r\n**Key Takeaway:** In a free attention market, truth does not automatically outcompete falsehood. Whatever is viral is not necessarily true—and once an influencer-algorithm-crowd loop launders a claim across platforms, sheer circulation begins to impersonate independent verification.\r\n:::"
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
      "puzzleId": "disinfo-networked-amplification",
      "puzzleRevision": "fnv1a32:48ac6f49",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:attention economy": {
          "x": 222.98,
          "y": 387.74,
          "pinned": false
        },
        "term:clickbait monetization": {
          "x": 227.35,
          "y": 558.51,
          "pinned": false
        },
        "term:native advertising": {
          "x": 78.7,
          "y": 323.25,
          "pinned": false
        },
        "term:attention speculation": {
          "x": 377.43,
          "y": 453.01,
          "pinned": false
        },
        "term:feigned news": {
          "x": 104.97,
          "y": 463.25,
          "pinned": false
        },
        "term:niche influencer": {
          "x": 360.33,
          "y": 172.4,
          "pinned": false
        },
        "term:engagement algorithm": {
          "x": 245.24,
          "y": 59.21,
          "pinned": false
        },
        "term:participatory crowd": {
          "x": 517.43,
          "y": 153.4,
          "pinned": false
        },
        "term:social proof": {
          "x": 336.14,
          "y": 306.42,
          "pinned": false
        },
        "term:false amplification": {
          "x": 412.17,
          "y": 23,
          "pinned": false
        },
        "term:narrative laundering": {
          "x": 686.2,
          "y": 179.95,
          "pinned": false
        },
        "term:data void": {
          "x": 632.11,
          "y": 51.54,
          "pinned": false
        },
        "term:trading up the chain": {
          "x": 860.19,
          "y": 181.88,
          "pinned": false
        },
        "term:cross-platform migration": {
          "x": 771.36,
          "y": 345.97,
          "pinned": false
        },
        "term:editorial epistemology": {
          "x": 774.93,
          "y": 23.01,
          "pinned": false
        },
        "term:bespoke reality": {
          "x": 533.42,
          "y": 494.45,
          "pinned": false
        },
        "term:malinformation": {
          "x": 478.85,
          "y": 622.67,
          "pinned": false
        },
        "term:Gish gallop": {
          "x": 604.14,
          "y": 603.42,
          "pinned": false
        },
        "term:ambivalent irony": {
          "x": 679.06,
          "y": 493.47,
          "pinned": false
        },
        "term:information cascade": {
          "x": 211.73,
          "y": 226.73,
          "pinned": false
        },
        "term:information whitewashing": {
          "x": 572.95,
          "y": 328.25,
          "pinned": false
        },
        "term:deep vernacular web": {
          "x": 835.41,
          "y": 517.88,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3977.57,
        "score": 3977.5737457037176
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-28T12:19:48.256Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "disinfo-networked-amplification",
      "puzzleRevision": "fnv1a32:48ac6f49",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 530,
          "y": 192.13,
          "pinned": false
        },
        "cluster:1": {
          "x": 865.99,
          "y": 348,
          "pinned": false
        },
        "cluster:2": {
          "x": 194.01,
          "y": 348,
          "pinned": false
        },
        "cluster:3": {
          "x": 534.01,
          "y": 519.9,
          "pinned": true
        }
      },
      "bridges": {
        "term:information cascade": {
          "x": 794.16,
          "y": 173.9,
          "pinned": false
        },
        "term:information whitewashing": {
          "x": 555.87,
          "y": 358.72,
          "pinned": false
        },
        "term:deep vernacular web": {
          "x": 322.21,
          "y": 522.02,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "attention economy",
          "clickbait monetization",
          "native advertising",
          "attention speculation",
          "feigned news"
        ],
        "cluster:1": [
          "niche influencer",
          "engagement algorithm",
          "participatory crowd",
          "social proof",
          "false amplification"
        ],
        "cluster:2": [
          "narrative laundering",
          "data void",
          "trading up the chain",
          "cross-platform migration",
          "editorial epistemology"
        ],
        "cluster:3": [
          "bespoke reality",
          "malinformation",
          "Gish gallop",
          "ambivalent irony"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "feigned news",
          "attention speculation",
          "clickbait monetization",
          "native advertising",
          "attention economy"
        ],
        "cluster:1": [
          "social proof",
          "false amplification",
          "engagement algorithm",
          "participatory crowd",
          "niche influencer"
        ],
        "cluster:2": [
          "narrative laundering",
          "editorial epistemology",
          "cross-platform migration",
          "trading up the chain",
          "data void"
        ],
        "cluster:3": [
          "malinformation",
          "ambivalent irony",
          "bespoke reality",
          "Gish gallop"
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
        "totalLength": 1182.5580527376324
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:24:41.392Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "disinfo-networked-amplification",
      "puzzleRevision": "fnv1a32:48ac6f49",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:attention economy": {
          "x": 432.73,
          "y": 217.6
        },
        "term:clickbait monetization": {
          "x": 235.92,
          "y": 37
        },
        "term:native advertising": {
          "x": 596.44,
          "y": 112.06
        },
        "term:attention speculation": {
          "x": 296.86,
          "y": 146.6
        },
        "term:feigned news": {
          "x": 681.73,
          "y": 37
        },
        "term:niche influencer": {
          "x": 964.6,
          "y": 291.33
        },
        "term:engagement algorithm": {
          "x": 857.82,
          "y": 68.06
        },
        "term:participatory crowd": {
          "x": 923.09,
          "y": 374.45
        },
        "term:social proof": {
          "x": 684.03,
          "y": 352.03
        },
        "term:false amplification": {
          "x": 975.19,
          "y": 152.99
        },
        "term:narrative laundering": {
          "x": 748.57,
          "y": 635.99
        },
        "term:data void": {
          "x": 546.88,
          "y": 409.62
        },
        "term:trading up the chain": {
          "x": 351.32,
          "y": 627.97
        },
        "term:cross-platform migration": {
          "x": 325.91,
          "y": 441.53
        },
        "term:editorial epistemology": {
          "x": 529.12,
          "y": 633.98
        },
        "term:bespoke reality": {
          "x": 69.21,
          "y": 518.05
        },
        "term:malinformation": {
          "x": 414.79,
          "y": 313.91
        },
        "term:Gish gallop": {
          "x": 128.5,
          "y": 229.63
        },
        "term:ambivalent irony": {
          "x": 156.6,
          "y": 610.94
        },
        "term:information cascade": {
          "x": 634.94,
          "y": 176.4
        },
        "term:information whitewashing": {
          "x": 844.93,
          "y": 501.92
        },
        "term:deep vernacular web": {
          "x": 318.13,
          "y": 521.47
        },
        "cluster:0": {
          "x": 472.38,
          "y": 37
        },
        "cluster:1": {
          "x": 806.78,
          "y": 229.86
        },
        "cluster:2": {
          "x": 576.36,
          "y": 513.67
        },
        "cluster:3": {
          "x": 199.35,
          "y": 362.49
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T17:24:19.852Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-30T17:23:54.401Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
