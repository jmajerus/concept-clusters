// Generated from content/puzzles/erosion-of-the-floor.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "erosion-of-the-floor",
  "title": "Erosion of the Floor",
  "category": "peace-conflict-studies",
  "categories": [
    "peace-conflict-studies",
    "political-science"
  ],
  "subcategories": {
    "peace-conflict-studies": "atrocity-genocide",
    "political-science": "international-relations"
  },
  "tags": [
    "war",
    "international law",
    "genocide"
  ],
  "info": "How the core protections against wartime atrocity -- from the Geneva Conventions to the Genocide Convention -- are supposed to work, and the documented patterns by which they're being violated.",
  "clusters": [
    {
      "id": "legal-floor",
      "name": "The Legal Floor",
      "color": "teal",
      "fact": "Even wars have rules, says the ICRC -- and these are among the most basic: spare civilians, weigh harm against military gain, take precautions before striking, and never punish a doctor, or a hospital, for treating the wounded.",
      "terms": [
        "distinction",
        "proportionality",
        "precaution in attack",
        "hors de combat",
        "Common Article 3",
        "medical neutrality"
      ],
      "seeds": [
        "distinction",
        "proportionality"
      ],
      "termInfo": {
        "Common Article 3": {
          "text": "The provision common to all four 1949 Geneva Conventions setting minimum protections that apply 'in all circumstances,' including in conflicts not between states.",
          "links": [
            {
              "href": "wiki:Geneva Conventions"
            }
          ]
        },
        "distinction": {
          "text": "The IHL principle requiring parties to a conflict to distinguish combatants and military objects from civilians and civilian objects, and to direct attacks only at the former.",
          "links": [
            {
              "href": "wiki:Distinction (law)"
            }
          ]
        },
        "hors de combat": {
          "text": "A person who is wounded, sick, shipwrecked, captured, or has surrendered, and may not be made the object of attack.",
          "links": [
            {
              "href": "wiki:Hors de combat"
            }
          ]
        },
        "medical neutrality": {
          "text": "The principle that medical personnel, facilities, and transport must not be attacked or interfered with, and that care must be given to anyone who needs it regardless of political or military affiliation.",
          "links": [
            {
              "href": "wiki:Medical neutrality"
            }
          ]
        },
        "precaution in attack": {
          "text": "Additional Protocol I, Article 57: those who plan or decide an attack must take all feasible precautions to verify the target and to minimize incidental civilian harm.",
          "links": [
            {
              "href": "https://www.icrc.org/en/document/conduct-hostilities-challenges-todays-armed-conflicts"
            }
          ]
        },
        "proportionality": {
          "text": "The rule that expected civilian harm from an attack must not be excessive in relation to the concrete military advantage anticipated. Put plainly, it accepts that some civilians will be killed.",
          "links": [
            {
              "href": "wiki:Proportionality (international humanitarian law)"
            }
          ]
        }
      }
    },
    {
      "id": "patterns-of-erosion",
      "name": "Patterns of Erosion",
      "color": "brown",
      "fact": "Erosion rarely looks like open rejection of the rules: sieges starve instead of shooting, wide-area weapons move the killing indoors, hospitals get struck and their staff detained, and belligerents relabel the same acts as necessity instead of naming them as violations.",
      "terms": [
        "starvation as a method of warfare",
        "explosive weapons in populated areas",
        "selective interpretation",
        "attacks on health care",
        "detention of medical personnel"
      ],
      "seeds": [
        "starvation as a method of warfare",
        "explosive weapons in populated areas"
      ],
      "termInfo": {
        "attacks on health care": {
          "text": "Direct violence against hospitals, clinics, ambulances, and health workers -- tracked in a standardized global dataset that has recorded thousands of verified incidents.",
          "links": [
            {
              "href": "https://extranet.who.int/ssa/Index.aspx",
              "label": "WHO Surveillance System for Attacks on Health Care"
            }
          ]
        },
        "detention of medical personnel": {
          "text": "No one may be punished for carrying out medical duties compatible with medical ethics, or compelled to act against them, regardless of who is being treated.",
          "links": [
            {
              "href": "https://ihl-databases.icrc.org/en/customary-ihl/v1/rule26",
              "label": "ICRC Customary IHL, Rule 26"
            }
          ]
        },
        "explosive weapons in populated areas": {
          "text": "Bombs, rockets, artillery, and similar weapons used in towns and cities -- roughly 90% of their casualties are civilians, and 83 states endorsed a political declaration addressing the practice in 2022.",
          "links": [
            {
              "href": "https://www.unocha.org/explosive-weapons-populated-areas"
            }
          ]
        },
        "selective interpretation": {
          "text": "The ICRC's own phrase for how vague or loophole-ridden legal standards -- in national legislation or in IHL itself -- get read in the narrowest, most self-serving way possible, letting a party technically comply with a rule while defeating its purpose. Exceptions get stretched the same way. A hospital can lose its protection if it is used for 'acts harmful to the enemy,' a phrase the law never defines, and the army that wants to strike is usually the one judging. Armies that strike hospitals often plead military necessity, but necessity cannot excuse what a rule forbids unless the rule itself says so.",
          "links": [
            {
              "href": "https://international-review.icrc.org/articles/how-national-implementation-affects-state-conduct-in-partnered-operations-914",
              "label": "ICRC International Review of the Red Cross"
            },
            {
              "href": "https://blogs.icrc.org/law-and-policy/2025/05/27/reaffirming-ihl-s-specific-protection-of-hospitals/",
              "label": "ICRC: Reaffirming the protection of hospitals (2025)"
            },
            {
              "href": "https://www.icrc.org/sites/default/files/wysiwyg/war-and-law/02_humanity_and_necessity-0.pdf",
              "label": "ICRC: The principles of humanity and necessity"
            }
          ]
        },
        "starvation as a method of warfare": {
          "text": "The deliberate deprivation of civilians of food, water, or other objects essential to survival -- banned outright since 1977, regardless of any claimed military advantage.",
          "links": [
            {
              "href": "https://starvationaccountability.org/wp-content/uploads/2022/11/Factsheet_1_Prohibition_of_Starvation_EN.pdf",
              "label": "Prohibition of starvation factsheet"
            }
          ]
        }
      }
    },
    {
      "id": "the-crime-of-crimes",
      "name": "The Crime of Crimes",
      "color": "olive",
      "fact": "Genocide is legally narrow by design: acts committed with intent to destroy a national, ethnical, racial, or religious group, in whole or in part -- political groups and so-called 'cultural genocide' were both deliberately left out when the Convention was drafted in 1948. Proving that intent, not just documenting the acts, is what separates genocide from every other crime in this puzzle.",
      "terms": [
        "genocide",
        "the Genocide Convention",
        "the duty to prevent",
        "political groups",
        "OHCHR",
        "genocide accusations"
      ],
      "seeds": [
        "genocide",
        "the Genocide Convention"
      ],
      "termInfo": {
        "OHCHR": {
          "text": "The UN's principal human rights office doesn't make legal determinations itself -- it provides expertise, methodology, and secretariat support to the independent Human Rights Council-mandated Commissions of Inquiry that investigate and document patterns that may constitute genocide. The final legal determination remains for a court: the ICJ for a state's responsibility, the ICC or an ad hoc tribunal for an individual's.",
          "links": [
            {
              "href": "https://www.ohchr.org/en/hr-bodies/hrc/co-is",
              "label": "OHCHR: HRC-mandated investigative bodies"
            }
          ]
        },
        "genocide": {
          "text": "The 'crime of crimes': acts committed with intent to destroy, in whole or in part, a national, ethnical, racial, or religious group.",
          "links": [
            {
              "href": "wiki:Genocide"
            }
          ]
        },
        "genocide accusations": {
          "text": "In January 2025, the U.S. determined that RSF militias had committed genocide in Darfur, consistent with an earlier U.S. determination for the same region in 2004. In Gaza, the UN's Independent International Commission of Inquiry concluded in September 2025 that Israel had committed genocide, and in June and October 2026 that the genocide was continuing after the ceasefire. Amnesty International, B'Tselem, Physicians for Human Rights Israel, and the International Association of Genocide Scholars have reached the same conclusion; Human Rights Watch made a narrower finding, of extermination and acts of genocide. Israel rejects the accusation, and no court has ruled on it.",
          "links": [
            {
              "href": "https://www.ohchr.org/en/hr-bodies/hrc/co-israel/index",
              "label": "UN Commission of Inquiry: reports and findings"
            }
          ]
        },
        "political groups": {
          "text": "'Political' groups appeared in the Genocide Convention's early drafts and were removed near the close of debate, chiefly at Soviet insistence, leaving political groups outside the Convention's protection to this day.",
          "links": [
            {
              "href": "https://openyls.law.yale.edu/entities/publication/44dfa504-50e6-4b07-977a-34e736109f81"
            }
          ]
        },
        "the Genocide Convention": {
          "text": "Adopted 9 December 1948, the treaty that first defined genocide as a crime under international law and obligated states to prevent and punish it.",
          "links": [
            {
              "href": "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-prevention-and-punishment-crime-genocide"
            }
          ]
        },
        "the duty to prevent": {
          "text": "Established by the ICJ in its 2007 Bosnia v. Serbia ruling: states must use all means reasonably available to prevent genocide -- a duty of conduct, not a guarantee of result. Serbia was found to have breached this duty over Srebrenica without being found to have committed the genocide itself. Genocide scholars argue the duty depends on watching a process, not waiting for a verdict: Gregory Stanton's widely used Ten Stages of Genocide -- classification, symbolization, discrimination, dehumanization, organization, polarization, preparation, persecution, extermination, denial -- treats genocide as an accumulation with visible warning signs at every stage, not a single moment that either has or hasn't occurred.",
          "links": [
            {
              "href": "https://www.icj-cij.org/node/101888"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "term": "intent to destroy",
      "clusters": [
        2,
        1
      ],
      "fact": "The Genocide Convention lists deliberately inflicting conditions of life calculated to destroy a group -- which can include siege and starvation -- as one of five acts that constitute genocide, but only when committed with intent to destroy the group as such. The same act can be a war crime, a crime against humanity, or genocide, depending on what can be proven about who was targeted, how widespread the pattern was, and why it was done.",
      "info": {
        "text": "Known in international criminal law as dolus specialis, or special intent -- the single hardest element of genocide to prove, since it requires evidence of purpose, not just the acts and their consequences.",
        "links": [
          {
            "href": "https://www.un.org/en/genocide-prevention/definition"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "genocide",
        "starvation as a method of warfare"
      ]
    },
    {
      "term": "crimes against humanity",
      "clusters": [
        1,
        2
      ],
      "fact": "Most documented atrocity in war doesn't land at either extreme of this puzzle. Crimes against humanity -- murder, extermination, persecution, and other acts committed as part of a widespread or systematic attack on a civilian population -- require no proof of intent to destroy a group, only knowledge of participating in the attack. That's a far lower bar than genocide, and it's why most international prosecutions for mass atrocity are actually brought under this category instead.",
      "info": {
        "text": "Defined in the Rome Statute, Article 7: acts such as murder, extermination, deportation, torture, or persecution, committed as part of a widespread or systematic attack against a civilian population.",
        "links": [
          {
            "href": "https://static.un.org/en/genocideprevention/crimes-against-humanity.shtml"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "explosive weapons in populated areas",
        "genocide"
      ]
    },
    {
      "term": "patients and staff",
      "clusters": [
        0,
        1
      ],
      "fact": "Every patient in a hospital is protected, whichever side they are on, and so are the people caring for them. If fighters misuse part of a hospital, that does not open the rest to attack, and the patients and staff inside don't lose their protection because of it. A warning does not settle the matter. Some patients can't be moved, and staff often stay with them. The rest need another hospital to go to, and there may not be one. When a hospital is destroyed, or its staff are killed or detained, everyone who would have needed them next loses them too.",
      "info": {
        "text": "The people being cared for in a hospital or clinic, civilian or wounded soldier, and the people caring for them. The rules that protect hospitals exist for their sake.",
        "links": [
          {
            "href": "https://www.upholdhumanityinwar.org/sites/default/files/2026-09/Global%20IHL%20initiative%20-%20Outcome%20document%20Workstream%205%20Hospitals%20-%20September%202026.pdf",
            "label": "Global IHL Initiative: Protecting medical facilities (2026)"
          },
          {
            "href": "https://www.icrc.org/en/document/protection-hospitals-during-armed-conflicts-what-law-says",
            "label": "ICRC: What the law says about hospitals"
          },
          {
            "href": "https://www.who.int/news/item/14-10-2023-evacuation-orders-by-israel-to-hospitals-in-northern-gaza-are-a-death-sentence-for-the-sick-and-injured",
            "label": "WHO: On orders to evacuate hospitals (2023)"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "medical neutrality",
        "attacks on health care"
      ]
    }
  ],
  "lenses": [
    {
      "id": "absolute-prohibitions",
      "prompt": "Which concepts name a protection that holds regardless of any calculation of military advantage -- not a balancing test, but a line that may not be crossed?",
      "explanation": "These five don't ask anyone to weigh costs and benefits -- they simply forbid the conduct outright, including genocide itself, a jus cogens norm with no military-necessity defense. Distinction and proportionality still involve a judgment call about what's excessive, feasible, or justified. Medical neutrality has a narrow exception: if part of a hospital is misused to harm the enemy, that part can become a target, and even then an attack must pass the test of proportionality. The people being treated there, and those treating them, still may not be targeted. Even the duty to prevent genocide is legally a duty of conduct, not an ironclad guarantee.",
      "targets": [
        "Common Article 3",
        "hors de combat",
        "patients and staff",
        "starvation as a method of warfare",
        "genocide"
      ],
      "reasons": {
        "Common Article 3": "Its guarantees apply 'in all circumstances,' independent of reciprocity or battlefield calculation.",
        "genocide": "A jus cogens norm -- no claim of military necessity or state interest can lawfully excuse it.",
        "hors de combat": "Once someone is wounded, captured, or surrendering, no assessment of military advantage can justify attacking them.",
        "starvation as a method of warfare": "This is banned outright as a method, not merely when its harm outweighs its advantage.",
        "patients and staff": "No one being cared for, and no one caring for them, may be made the target of an attack, even if the hospital around them has lost its own protection."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Even Wars Have Rules",
    "summary": "What the Geneva Conventions and the Genocide Convention actually require, and how those requirements are being tested.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "## Even wars have rules\r\n\r\nThat's not a moral hope -- it's the plain statement the ICRC uses to describe the actual law. The 1949 Geneva Conventions and their Additional Protocols set out specific, concrete obligations for anyone fighting a war: don't attack civilians, weigh harm against military advantage before striking, take precautions, and never turn away the wounded or the doctors who treat them, regardless of which side they're on.\r\n\r\nNone of this is abstract. It's tested, by name, in the reporting the ICRC and others publish every year -- hospitals struck, sieges that starve rather than shoot, medical staff detained for treating the wrong patient. Some of these acts are absolute violations, banned outright. Others involve a real judgment call that gets stretched, in practice, to excuse conduct the rule was never meant to allow.\r\n\r\nOne category sits apart from the rest: genocide. It isn't a Geneva Conventions concept at all -- it comes from a separate 1948 treaty, and it can happen with or without a war going on. What makes an act genocide isn't its scale or brutality alone; it's proof of intent to destroy a specific group, in whole or in part. The same siege that starves a population can be a war crime, a crime against humanity, or genocide -- the difference is not what happened, but what can be proven about who was targeted, how widespread the pattern was, and why. This isn't a binary between genocide and innocence: crimes against humanity require no proof of group-destruction intent at all, only knowledge of participating in a widespread or systematic attack on civilians, and it's the category under which most mass-atrocity prosecutions actually succeed. Failing to prove genocide's narrow intent element doesn't mean nothing happened -- it usually means a different, more provable crime did.\r\n\r\nGenocide accusations aren't only historical, either. In January 2025, the United States determined that RSF militias had committed genocide in Darfur, Sudan, consistent with an earlier U.S. determination for the same region in 2004. In November 2026, the International Court of Justice ruled that Myanmar had committed genocide against the Rohingya in 2017, the first time it has held a state directly responsible for the crime.\r\n\r\nIn Gaza, the UN's Independent International Commission of Inquiry concluded in September 2025 that Israel had committed genocide, and found in June and October 2026 that the genocide was continuing after the October 2025 ceasefire. Amnesty International, the Israeli organizations B'Tselem and Physicians for Human Rights Israel, and the International Association of Genocide Scholars have reached the same conclusion. Human Rights Watch made a narrower finding: extermination, which is a crime against humanity, and acts of genocide. Israel rejects the accusation. No court has ruled on it. The Commission makes its findings on \"reasonable grounds,\" a lower standard of proof than the Court's, and South Africa's case against Israel has been before the Court since December 2023, with written arguments alone scheduled to run into 2029. Bosnia's case against Serbia took almost fourteen years from filing to judgment; The Gambia's case against Myanmar took seven. That gap matters: genocide is an accumulation, and a verdict arriving after the accumulation has run its course cannot prevent what it was meant to stop. It's the reason corroborated, on-the-ground investigation carries real weight in real time, independent of whatever a court eventually decides.\r\n\r\nHow politically charged this space has become is illustrated by what happened to one investigator. In July 2025, the U.S. sanctioned Francesca Albanese, the UN Special Rapporteur on the Palestinian territories who had pressed the ICC to prosecute U.S. and Israeli nationals -- freezing any funds owed to her in the U.S., including royalties from her own book on the subject, and citing the fact that neither the U.S. nor Israel has joined the Rome Statute she was trying to invoke. The sanctions were briefly lifted after a federal judge called them a restriction on her speech, then reimposed about a week later. UN human rights experts called the episode an assault on the human rights system itself. Bringing a genocide case, in other words, is not just a legal question -- it can carry a direct personal and political cost for anyone who tries.\r\n\r\nThat accumulation has an actual, mapped shape. Gregory Stanton's Ten Stages of Genocide -- classification, symbolization, discrimination, dehumanization, organization, polarization, preparation, persecution, extermination, denial -- was developed after Stanton found the same escalating pattern across genocide after genocide he studied. The stages aren't a strict sequence; Stanton himself has said several usually operate at once. But the pattern is real, and it's been used by the U.S. State Department and the UN for prediction and prevention ever since. By the time a genocide charge is formally leveled, the accumulation behind it has usually been visible for a long time. Fixating on whether the legal switch has been flipped, while the build-up that preceded it goes comparatively unwatched, is exactly the failure mode atrocity-prevention scholars built this framework to correct.\r\n\r\nThe rules of war are a floor, the least that armies owe people. They were written by governments that expected to fight more wars, and they accept that some civilians will be killed, so long as the harm is not judged excessive for the military gain. By that reasoning, the death of a newborn in an incubator can be counted as incidental and called lawful. Most people know without being taught that this is wrong. The treaties leave room for that knowledge. Where the written rules are silent, they say, people remain protected by the principles of humanity and the public conscience.\r\n\r\nAs you work through this puzzle, notice which protections are unconditional -- and which ones depend on a claim that might not hold up."
    },
    "links": [
      {
        "href": "https://www.icrc.org/en/law-and-policy/respect-ihl",
        "label": "ICRC: Respect for IHL"
      },
      {
        "href": "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-prevention-and-punishment-crime-genocide",
        "label": "The Genocide Convention (OHCHR)"
      },
      {
        "href": "https://www.genocidewatch.com/tenstages",
        "label": "Genocide Watch: The Ten Stages of Genocide"
      },
      {
        "href": "https://docs.un.org/en/A/81/430",
        "label": "UN Commission of Inquiry: October 2026 report"
      },
      {
        "href": "https://icj-cij.org/case/178",
        "label": "ICJ: The Gambia v. Myanmar"
      },
      {
        "href": "https://genocidescholars.org/join/",
        "label": "IAGS membership criteria"
      },
      {
        "href": "https://casebook.icrc.org/a_to_z/glossary/martens-clause",
        "label": "ICRC: The Martens Clause, on humanity and the public conscience"
      }
    ]
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Opus 5.5)",
        "kind": "generative"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "erosion-of-the-floor",
      "puzzleRevision": "fnv1a32:b45005be",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:distinction": {
          "x": 637.31,
          "y": 128.55,
          "pinned": false
        },
        "term:proportionality": {
          "x": 587.04,
          "y": 248.27,
          "pinned": false
        },
        "term:precaution in attack": {
          "x": 773.96,
          "y": 178.86,
          "pinned": false
        },
        "term:hors de combat": {
          "x": 707.38,
          "y": 23,
          "pinned": false
        },
        "term:Common Article 3": {
          "x": 556.49,
          "y": 23,
          "pinned": false
        },
        "term:medical neutrality": {
          "x": 401.4,
          "y": 23,
          "pinned": false
        },
        "term:starvation as a method of warfare": {
          "x": 305.25,
          "y": 339.28,
          "pinned": true
        },
        "term:explosive weapons in populated areas": {
          "x": 289.85,
          "y": 584.42,
          "pinned": true
        },
        "term:selective interpretation": {
          "x": 117.91,
          "y": 255.62,
          "pinned": false
        },
        "term:attacks on health care": {
          "x": 264.64,
          "y": 130.42,
          "pinned": false
        },
        "term:detention of medical personnel": {
          "x": 119.79,
          "y": 473.7,
          "pinned": false
        },
        "term:genocide": {
          "x": 522.22,
          "y": 511.92,
          "pinned": false
        },
        "term:the Genocide Convention": {
          "x": 718.64,
          "y": 527.26,
          "pinned": true
        },
        "term:the duty to prevent": {
          "x": 746.72,
          "y": 653.66,
          "pinned": false
        },
        "term:political groups": {
          "x": 709.65,
          "y": 326.88,
          "pinned": false
        },
        "term:OHCHR": {
          "x": 442.88,
          "y": 464.75,
          "pinned": false
        },
        "term:genocide accusations": {
          "x": 837.42,
          "y": 425.49,
          "pinned": false
        },
        "term:intent to destroy": {
          "x": 529.21,
          "y": 385.36,
          "pinned": false
        },
        "term:crimes against humanity": {
          "x": 546.41,
          "y": 646.98,
          "pinned": true
        },
        "term:patients and staff": {
          "x": 453.68,
          "y": 175.53,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4515.95,
        "score": 4515.945790698646
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-26T00:25:26.020Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "erosion-of-the-floor",
      "puzzleRevision": "fnv1a32:b45005be",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 194.34,
          "y": 270.55,
          "pinned": false
        },
        "cluster:1": {
          "x": 533.92,
          "y": 505.69,
          "pinned": false
        },
        "cluster:2": {
          "x": 870.76,
          "y": 212.66,
          "pinned": true
        }
      },
      "bridges": {
        "term:intent to destroy": {
          "x": 623.74,
          "y": 251.06,
          "pinned": true
        },
        "term:crimes against humanity": {
          "x": 823.48,
          "y": 438.77,
          "pinned": false
        },
        "term:patients and staff": {
          "x": 290.59,
          "y": 461.66,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "distinction",
          "proportionality",
          "precaution in attack",
          "hors de combat",
          "Common Article 3",
          "medical neutrality"
        ],
        "cluster:1": [
          "starvation as a method of warfare",
          "explosive weapons in populated areas",
          "selective interpretation",
          "attacks on health care",
          "detention of medical personnel"
        ],
        "cluster:2": [
          "genocide",
          "the Genocide Convention",
          "the duty to prevent",
          "political groups",
          "OHCHR",
          "genocide accusations"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "hors de combat",
          "Common Article 3",
          "precaution in attack",
          "medical neutrality",
          "proportionality",
          "distinction"
        ],
        "cluster:1": [
          "attacks on health care",
          "starvation as a method of warfare",
          "explosive weapons in populated areas",
          "detention of medical personnel",
          "selective interpretation"
        ],
        "cluster:2": [
          "OHCHR",
          "the duty to prevent",
          "the Genocide Convention",
          "genocide accusations",
          "political groups",
          "genocide"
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
        "totalLength": 1077.034360465378
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-26T00:26:49.008Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "erosion-of-the-floor",
      "puzzleRevision": "fnv1a32:b45005be",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:distinction": {
          "x": 186.76,
          "y": 76.23
        },
        "term:proportionality": {
          "x": 556.8,
          "y": 169.63
        },
        "term:precaution in attack": {
          "x": 384.22,
          "y": 41.95
        },
        "term:hors de combat": {
          "x": 211.6,
          "y": 183.69
        },
        "term:Common Article 3": {
          "x": 582.89,
          "y": 67
        },
        "term:medical neutrality": {
          "x": 370.37,
          "y": 235.69
        },
        "term:starvation as a method of warfare": {
          "x": 685.08,
          "y": 614
        },
        "term:explosive weapons in populated areas": {
          "x": 683.32,
          "y": 343.13
        },
        "term:selective interpretation": {
          "x": 951.52,
          "y": 397.4
        },
        "term:attacks on health care": {
          "x": 881.61,
          "y": 263.02
        },
        "term:detention of medical personnel": {
          "x": 930.61,
          "y": 577.93
        },
        "term:genocide": {
          "x": 318.9,
          "y": 387.16
        },
        "term:the Genocide Convention": {
          "x": 137.39,
          "y": 364.44
        },
        "term:the duty to prevent": {
          "x": 92.73,
          "y": 565.24
        },
        "term:political groups": {
          "x": 357.45,
          "y": 554.89
        },
        "term:OHCHR": {
          "x": 67.67,
          "y": 464.05
        },
        "term:genocide accusations": {
          "x": 231.62,
          "y": 617.01
        },
        "term:intent to destroy": {
          "x": 504.64,
          "y": 515.44
        },
        "term:crimes against humanity": {
          "x": 562.56,
          "y": 427.38
        },
        "term:patients and staff": {
          "x": 647.8,
          "y": 252.5
        },
        "cluster:0": {
          "x": 370.3,
          "y": 136.52
        },
        "cluster:1": {
          "x": 807.08,
          "y": 484.71
        },
        "cluster:2": {
          "x": 252.96,
          "y": 478.14
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-26T00:26:09.271Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-25T23:24:57.022Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
