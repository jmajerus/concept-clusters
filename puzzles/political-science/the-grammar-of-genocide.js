// Generated from content/puzzles/the-grammar-of-genocide.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-grammar-of-genocide",
  "title": "The Grammar of Genocide",
  "category": "peace-conflict-studies",
  "categories": [
    "peace-conflict-studies",
    "history-society",
    "political-science"
  ],
  "subcategories": {
    "peace-conflict-studies": "atrocity-genocide"
  },
  "tags": [
    "genocide",
    "comparative history",
    "war"
  ],
  "info": {
    "text": "Five genocides -- Ottoman Armenia, Nazi Germany, Khmer Rouge Cambodia, Hutu Power Rwanda, and Bosnian Serb Srebrenica -- separated by continent, ideology, and half a century, independently built the same recognizable architecture around the same central claim: a target group stripped of its humanity, an objective fused to eliminating it, language built to make the killing itself sayable, a disproportionate grievance cited as origin, and administration carried out by ordinary functionaries.",
    "links": [
      {
        "href": "wiki:Genocide"
      }
    ],
    "citations": [
      {
        "title": "Eichmann in Jerusalem: A Report on the Banality of Evil",
        "author": "Arendt, Hannah",
        "publisher": "Viking Press",
        "year": "1963"
      },
      {
        "title": "Moral Disengagement: How People Do Harm and Live with Themselves",
        "author": "Bandura, Albert",
        "publisher": "Worth Publishers",
        "year": "2016"
      },
      {
        "title": "Ordinary Men: Reserve Police Battalion 101 and the Final Solution in Poland",
        "author": "Browning, Christopher R.",
        "publisher": "HarperCollins",
        "year": "1992"
      },
      {
        "title": "The Ten Stages of Genocide",
        "author": "Stanton, Gregory H.",
        "publisher": "Genocide Watch"
      }
    ]
  },
  "clusters": [
    {
      "id": "grievance-fused-to-objective",
      "name": "Grievance Fused to Objective",
      "color": "amber",
      "fact": "A river corridor, a living space claimed for a self-declared master race, a classless agrarian utopia purged of its old cities, a national economy remade under one ethnicity's ownership -- each of these was a concrete, statable objective, and in each case the campaign against a targeted population was framed as the means of achieving it, not as an end pursued for its own sake.",
      "terms": [
        "Lebensraum",
        "Year Zero",
        "Strategic Objective No. 3",
        "Turkification"
      ],
      "seeds": [
        "Lebensraum",
        "Year Zero"
      ],
      "termInfo": {
        "Lebensraum": {
          "text": "Nazi Germany's territorial doctrine calling for 'living space' in Eastern Europe to be settled by Germans -- a colonization project that required removing or exterminating the populations already living there.",
          "links": [
            {
              "href": "wiki:Lebensraum"
            }
          ]
        },
        "Strategic Objective No. 3": {
          "text": "One of six strategic objectives the Bosnian Serb assembly declared in May 1992: establishing a corridor along the Drina River valley by eliminating it as a border between Republika Srpska and Serbia -- a goal that required removing the Bosniak communities living in that valley.",
          "links": [
            {
              "href": "wiki:Republika Srpska (1992–1995)"
            }
          ]
        },
        "Turkification": {
          "text": "The Committee of Union and Progress's project of remaking Anatolia's economy and population under Turkish Muslim ownership; confiscated Armenian property, businesses, and wealth were systematically redistributed to create a new Turkish bourgeoisie.",
          "links": [
            {
              "href": "wiki:Turkification"
            }
          ]
        },
        "Year Zero": "The Khmer Rouge's claim to be restarting Cambodian history from a classless agrarian 'golden age,' which required eliminating the urban, educated, and religious classes it treated as remnants of a corrupt old society."
      }
    },
    {
      "id": "dehumanization",
      "name": "Dehumanization",
      "color": "magenta",
      "fact": "Untermenschen for the races claimed unfit to share German soil, cockroaches for Tutsi neighbors, harmful microbes for Armenian communities the Ottoman state diagnosed as a national disease, a genetic defect for Bosniak Muslims -- in each case, the same underlying move recurred independently, in unconnected eras and languages: the target population's membership in the human species was denied in so many words, before a single person was killed.",
      "terms": [
        "Untermenschen",
        "inyenzi",
        "harmful microbes",
        "genetically deformed"
      ],
      "seeds": [
        "Untermenschen",
        "inyenzi"
      ],
      "termInfo": {
        "Untermenschen": {
          "text": "German for 'subhumans' -- Nazi racial doctrine's term for Jews, Roma, Slavs, and others deemed biologically inferior and unfit to share German-controlled territory, used in official policy and propaganda alike.",
          "links": [
            {
              "href": "wiki:Untermensch"
            }
          ]
        },
        "genetically deformed": {
          "text": "In 1993, Bosnian Serb leader Biljana Plavšić described Bosnian Muslims' conversion to Islam centuries earlier as a source of biological corruption, calling them 'a genetic defect on the Serbian body' -- a claim of fabricated biology with no scientific basis.",
          "links": [
            {
              "href": "wiki:Biljana Plavšić"
            }
          ]
        },
        "harmful microbes": {
          "text": "A framing recorded verbatim from Committee of Union and Progress circles: Armenians described as 'harmful microbes' infecting the body of the nation, with deportation and killing framed as a doctor's necessary treatment. The identical metaphor -- hidden 'microbes' inside the revolution -- resurfaced independently in Khmer Rouge Cambodia six decades later.",
          "links": [
            {
              "href": "wiki:Armenian genocide"
            }
          ]
        },
        "inyenzi": {
          "text": "Kinyarwanda for 'cockroach' -- the term Hutu Power radio and propaganda used for Tutsi civilians in the years before the 1994 genocide, recasting a human population as vermin to be exterminated.",
          "links": [
            {
              "href": "wiki:Rwandan genocide"
            }
          ]
        }
      }
    },
    {
      "id": "the-redescription",
      "name": "The Redescription",
      "color": "blue",
      "fact": "'Special treatment' for murder, 'resettlement' for death marches, 'unbearable insecurity' for extermination, 'smashed' for executed -- each regime built a vocabulary that let its own officials, soldiers, and neighbors carry out killing without describing it to themselves as killing.",
      "terms": [
        "Sonderbehandlung",
        "smash",
        "Directive 7",
        "relocation"
      ],
      "seeds": [
        "Sonderbehandlung",
        "smash"
      ],
      "termInfo": {
        "Directive 7": "Signed by Republika Srpska president Radovan Karadžić on March 8, 1995, this directive ordered VRS troops to create 'an unbearable situation of total insecurity with no hope of further survival' for Srebrenica's and Žepa's inhabitants -- a policy outcome named without naming the killing that would produce it.",
        "Sonderbehandlung": {
          "text": "German for 'special treatment' -- the term Nazi administrative documents, including the Wannsee Protocol, used in place of 'murder' or 'extermination.'",
          "links": [
            {
              "href": "wiki:Sonderbehandlung"
            }
          ]
        },
        "relocation": {
          "text": "Ottoman officials, including Talaat Pasha, described the 1915 deportation of Armenians -- forced marches into the Syrian desert that killed most of those forced onto them -- as 'relocation' and 'resettlement' undertaken for wartime security.",
          "links": [
            {
              "href": "wiki:Armenian genocide"
            }
          ]
        },
        "smash": {
          "text": "Khmer Rouge internal terminology, documented in the regime's own interrogation logs and confessions, for execution: prisoners and their families were 'smashed' rather than killed, a term used matter-of-factly in official paperwork.",
          "links": [
            {
              "href": "wiki:Tuol Sleng Genocide Museum"
            }
          ]
        }
      }
    },
    {
      "id": "disproportion-cited-as-origin",
      "name": "Disproportion Cited as Origin",
      "color": "olive",
      "fact": "A handful of raids, a discredited myth about a lost war, a suspicion with no evidence behind it -- in each case, a real or invented injury, disproportionate by any measure to what followed, was cited for years afterward as the reason a targeted population had brought its own destruction on itself.",
      "terms": [
        "the stab-in-the-back myth",
        "Naser Orić's raids",
        "hidden enemies"
      ],
      "seeds": [
        "the stab-in-the-back myth",
        "Naser Orić's raids"
      ],
      "termInfo": {
        "Naser Orić's raids": {
          "text": "Bosniak forces commanded by Naser Orić, based in the Srebrenica enclave, raided and destroyed dozens of surrounding Serb villages between 1992 and early 1993, killing Serb civilians and giving Bosnian Serb commanders a grievance they cited for years afterward.",
          "links": [
            {
              "href": "wiki:Naser Orić"
            }
          ]
        },
        "hidden enemies": "By 1976, Khmer Rouge leadership had grown convinced that 'hidden enemies' had infiltrated the revolution; suspicion alone, with no evidence of any act, became sufficient grounds for execution, driving purges that killed thousands of the party's own cadres alongside civilians.",
        "the stab-in-the-back myth": {
          "text": "The false claim, embraced across the German nationalist right after 1918, that Germany's WWI defeat was caused by domestic betrayal rather than military failure; Jews were cast as chief among the 'traitors,' a founding grievance Nazi propaganda built on for two decades before the Holocaust.",
          "links": [
            {
              "href": "wiki:Stab-in-the-back myth"
            }
          ]
        }
      }
    },
    {
      "id": "ordinary-bureaucracy",
      "name": "Ordinary Bureaucracy",
      "color": "brown",
      "fact": "Fifteen officials over breakfast, an army corps with a chain of command, a ministry issuing telegrams province by province, neighbors organized into militia cells by local officials -- in each case, the killing was carried out as administration: assigned, scheduled, and logged by people doing a job.",
      "terms": [
        "the Wannsee Conference",
        "the Interahamwe",
        "Drina Corps",
        "the Tehcir Law"
      ],
      "seeds": [
        "the Wannsee Conference",
        "the Interahamwe"
      ],
      "termInfo": {
        "Drina Corps": {
          "text": "The VRS army corps responsible for the eastern Bosnia front, tasked with executing the strategic goal against Srebrenica and, in July 1995, Operation Krivaja 95; its deputy commander during the assault, Radislav Krstić, later became the first person the ICTY convicted of genocide.",
          "links": [
            {
              "href": "wiki:Drina Corps"
            }
          ]
        },
        "the Interahamwe": {
          "text": "A militia organized under Rwanda's ruling party and armed and directed through local government structures, the Interahamwe carried out much of the killing during the 1994 genocide at the direction of local officials -- administration reaching down to the neighborhood level.",
          "links": [
            {
              "href": "wiki:Interahamwe"
            }
          ]
        },
        "the Tehcir Law": {
          "text": "The Ottoman government's Temporary Law of Deportation, passed May 29, 1915, gave officials legal authorization to deport 'anyone it sensed' as a security threat; Interior Minister Talaat Pasha's ministry then administered the deportations telegram by telegram, province by province.",
          "links": [
            {
              "href": "wiki:Tehcir Law"
            }
          ]
        },
        "the Wannsee Conference": {
          "text": "A January 1942 meeting of fifteen senior German officials, convened to coordinate the 'Final Solution' across government ministries -- planning genocide as an interagency logistics problem rather than a single agency's secret.",
          "links": [
            {
              "href": "wiki:Wannsee Conference"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "pretext",
      "term": "pretext",
      "clusters": [
        3,
        0
      ],
      "fact": "The disproportionate incident supplies the public justification; the strategic objective supplies the actual motive. A corridor, a living space, a classless utopia, and a remade national economy were never publicly named as the reason -- a raid, a betrayal myth, or a hidden enemy was named instead, and did the work of making the deeper objective sayable as self-defense.",
      "info": "The mechanism by which a disproportionate grievance is made to stand in publicly for an objective that could not be stated as plainly.",
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 0
      }
    },
    {
      "id": "moral-disengagement",
      "term": "moral disengagement",
      "clusters": [
        0,
        2,
        1
      ],
      "fact": "Psychologist Albert Bandura's term for the specific cognitive moves that let ordinary people participate in harm they would otherwise refuse. Euphemistic labeling and dehumanization are two distinct moves in his framework, not one: a stated objective needs language that hides the killing from the people carrying it out, and it separately needs language that denies the target's humanity -- and every case on this board deployed both at once.",
      "info": {
        "text": "Albert Bandura's framework for the mechanisms -- among them euphemistic labeling and dehumanization, treated as distinct mechanisms -- that let people bypass their own moral standards while preserving a positive self-image.",
        "links": [
          {
            "href": "wiki:Moral disengagement"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "banality-of-evil",
      "term": "the banality of evil",
      "clusters": [
        2,
        4
      ],
      "fact": "Administering genocide required no exceptional hatred from the people who carried it out -- only a role to fill inside a bureaucracy that had already done the moral work of redescribing the killing as something else. Hannah Arendt first identified the underlying failure watching Adolf Eichmann's 1961 trial: 'The longer one listened to him, the more obvious it became that his inability to speak was closely connected with an inability to think, namely, to think from the standpoint of somebody else.'",
      "info": {
        "text": "Arendt's account of Eichmann as a shallow, clichéd bureaucrat rather than a fanatic -- evidence, in her reading, that participation in genocide requires no special reservoir of hatred, only the right structure and permission.",
        "links": [
          {
            "href": "wiki:Banality of evil"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "Sonderbehandlung",
        "the Wannsee Conference"
      ]
    },
    {
      "id": "classification",
      "term": "classification",
      "clusters": [
        1,
        4
      ],
      "fact": "Administrative classification and the claim that a group is less than human don't arrive in a fixed order -- Gregory Stanton's own staged model of genocide places classification before dehumanization, not after. Rwanda's Hutu-Tutsi-Twa identity cards were a Belgian colonial-era classification already six decades old when Hutu Power radio's dehumanizing broadcasts began; Nazi Germany's Nuremberg Laws, by contrast, formally classified 'Jewish' by ancestry only after antisemitic dehumanizing rhetoric had circulated in party doctrine for over a decade. Whichever comes first, once a dehumanizing claim also has a form, a stamp, and a file, ordinary bureaucrats can act on it without any one of them personally deciding who counts as human.",
      "info": "The administrative act of converting a category into an official, recorded classification. Whether that category was already dehumanized or became so afterward varies by case -- this board's own cases run in both directions.",
      "relationKind": "cross-cutting"
    },
    {
      "id": "collective-blame",
      "term": "collective blame",
      "clusters": [
        1,
        3
      ],
      "fact": "A raid, a lost war, or an unproven suspicion involved specific people -- or, in the case of a war-defeat myth, no one at all -- but the response held the whole group responsible: an entire population was blamed for what a few of its members did, or were accused of doing. The order isn't fixed here either: the stab-in-the-back myth took hold in Germany more than a decade before Nazi doctrine had fully worked out its dehumanizing vocabulary, so collective blame can build toward a dehumanizing claim as easily as it can build on one already made. Either way, treating a population as a single undifferentiated mass is what lets a disproportionate grievance scale from one incident to an entire people.",
      "info": "The attribution of an act, or an alleged act, to an entire group rather than to the individuals responsible for it -- an external judgment imposed on the group, not a claim about anyone's actual moral state. Closely related to dehumanization, without a fixed order between them.",
      "relationKind": "cross-cutting"
    }
  ],
  "lenses": [
    {
      "id": "named-decisions",
      "prompt": "Which concepts are dated official documents?",
      "explanation": "Each is a specific, authored, dated record -- not a belief, an action, or an organization that spread without a single decision-maker.",
      "targets": [
        "Strategic Objective No. 3",
        "Directive 7",
        "the Tehcir Law"
      ],
      "reasons": {
        "Directive 7": "Signed by a named president.",
        "Strategic Objective No. 3": "Adopted as a formal assembly resolution.",
        "the Tehcir Law": "Passed as government legislation."
      }
    },
    {
      "id": "the-declaration",
      "prompt": "Which concepts declare a population outside human moral concern?",
      "explanation": "Four separate vocabularies making the identical underlying claim, independently, in four unconnected eras.",
      "targets": [
        "Untermenschen",
        "inyenzi",
        "harmful microbes",
        "genetically deformed"
      ],
      "reasons": {
        "Untermenschen": "Race science's register.",
        "genetically deformed": "Genetics' register.",
        "harmful microbes": "Medicine's register.",
        "inyenzi": "Entomology's register."
      }
    },
    {
      "id": "the-analytical-layer",
      "prompt": "Which concepts are interpretive frameworks?",
      "explanation": "Each interprets the pattern rather than reporting one genocide's own documented record.",
      "targets": [
        "pretext",
        "moral disengagement",
        "the banality of evil",
        "classification",
        "collective blame"
      ],
      "reasons": {
        "classification": "A generic administrative mechanism.",
        "collective blame": "A generic attributional mechanism.",
        "moral disengagement": "Bandura's psychological framework.",
        "pretext": "A generic mechanism, not tied to any one case.",
        "the banality of evil": "Arendt's interpretive claim about Eichmann."
      }
    },
    {
      "id": "the-declaration-at-work",
      "prompt": "Which concepts translate dehumanization into a practical instrument?",
      "explanation": "Neither claims which came first -- this board's own cases show each one preceding dehumanization in one instance and following it in another.",
      "targets": [
        "classification",
        "collective blame"
      ],
      "reasons": {
        "classification": "Turns dehumanization into an administrative record a bureaucrat can act on.",
        "collective blame": "Turns dehumanization into grounds for blaming an entire population for one incident."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "beyond-the-mandate",
        "reason": "Compare the Rwandan case's specific mechanism -- the deliberate withholding of a word -- against the language mechanisms sampled here.",
        "via": [
          "redescription"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Before You Begin: One Impulse, Many Vocabularies",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "## One impulse, many vocabularies\r\n\r\nFive genocides -- Ottoman Armenia, Nazi Germany, Khmer Rouge Cambodia, Hutu Power Rwanda, Bosnian Serb Srebrenica -- share no era, ideology, or geography. Genocide studies has a name for what they do share: dehumanization -- the declaration that a target group falls outside the boundary of who counts as fully human, and therefore outside the rules of moral concern that would otherwise apply to killing them.\r\n\r\nWhat changes from case to case is only the vocabulary supplying that declaration. Nazi race science called Jews, Roma, and Slavs Untermenschen. Hutu Power radio called Tutsi neighbors inyenzi -- cockroaches. Ottoman officials called Armenians harmful microbes infecting the nation's body, a disease requiring a doctor's treatment. A Bosnian Serb leader called Bosnian Muslims a genetic defect. Four eras, four unconnected vocabularies -- race science, entomology, medicine, genetics -- reaching for the same underlying claim by different routes: this group does not fully belong to the species whose members deserve protection.\r\n\r\nThis puzzle traces the architecture a state or movement built -- the objective, the directive, the propaganda category, the administrative apparatus. Christopher Browning's study of a single Holocaust killing unit found individual men complying under peer pressure and duress, without needing full personal conviction -- but that's a claim about behavior in the moment, a different question from what built the architecture those men already stood inside. Some sense that the targeted group counted for less had almost certainly already filtered through the surrounding culture before that architecture was ever built -- a slogan like Untermenschen or inyenzi usually crystallizes a prejudice already circulating, rather than inventing it from nothing. The specific, coined slogans traced here aren't always first in the documented paper trail, though: in these five cases, classification and collective blame each precede a slogan in one instance and follow it in another.\r\n\r\nNone of this makes the people who built and ran these machines less responsible for choosing to believe it, or for building the machinery that made it easy to believe. If anything, it's a harder conclusion to sit with than \"they were monsters\": the capacity these five cases required wasn't rare. A plausible-sounding vocabulary, and a structure willing to act on it, were enough.\r\n\r\n**Before you start:** if the same move recurs under this many different vocabularies, what should that suggest about which words are worth watching for now?"
    },
    "article": {
      "url": "https://essay.majerus.us/what-the-grammar-made-sayable/",
      "title": "What the Grammar Made Sayable",
      "summary": "How five twentieth-century genocides built the same machinery of objective, pretext, dehumanization, euphemism, and bureaucracy—what that machinery did to the people trapped inside it—and how denial and bystander silence shield atrocities today.",
      "estimatedMinutes": 35
    }
  },
  "provenance": {
    "collaboration": "humanPrimary",
    "contributors": [
      {
        "name": "Claude"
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
      "puzzleId": "the-grammar-of-genocide",
      "puzzleRevision": "fnv1a32:0250f6a3",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Lebensraum": {
          "x": 300,
          "y": 345.18,
          "pinned": false
        },
        "term:Year Zero": {
          "x": 193.82,
          "y": 326.37,
          "pinned": false
        },
        "term:Strategic Objective No. 3": {
          "x": 341.36,
          "y": 497.91,
          "pinned": false
        },
        "term:Turkification": {
          "x": 182.87,
          "y": 443.15,
          "pinned": false
        },
        "term:Untermenschen": {
          "x": 509.47,
          "y": 218.37,
          "pinned": false
        },
        "term:inyenzi": {
          "x": 601.37,
          "y": 156.17,
          "pinned": false
        },
        "term:harmful microbes": {
          "x": 605.93,
          "y": 35.82,
          "pinned": false
        },
        "term:genetically deformed": {
          "x": 450.27,
          "y": 78.43,
          "pinned": false
        },
        "term:Sonderbehandlung": {
          "x": 604.02,
          "y": 443.38,
          "pinned": false
        },
        "term:smash": {
          "x": 530.64,
          "y": 530.82,
          "pinned": false
        },
        "term:Directive 7": {
          "x": 715.36,
          "y": 516.21,
          "pinned": false
        },
        "term:relocation": {
          "x": 616.18,
          "y": 572.71,
          "pinned": false
        },
        "term:the stab-in-the-back myth": {
          "x": 261.5,
          "y": 97.66,
          "pinned": false
        },
        "term:Naser Orić's raids": {
          "x": 78.7,
          "y": 83.04,
          "pinned": false
        },
        "term:hidden enemies": {
          "x": 140.55,
          "y": 218.34,
          "pinned": false
        },
        "term:the Wannsee Conference": {
          "x": 735.18,
          "y": 195.09,
          "pinned": false
        },
        "term:the Interahamwe": {
          "x": 890.75,
          "y": 141.51,
          "pinned": false
        },
        "term:Drina Corps": {
          "x": 793.9,
          "y": 54.95,
          "pinned": false
        },
        "term:the Tehcir Law": {
          "x": 872.63,
          "y": 279.68,
          "pinned": false
        },
        "term:pretext": {
          "x": 251.26,
          "y": 246.12,
          "pinned": false
        },
        "term:moral disengagement": {
          "x": 468.63,
          "y": 361.45,
          "pinned": false
        },
        "term:the banality of evil": {
          "x": 750.11,
          "y": 374.77,
          "pinned": false
        },
        "term:classification": {
          "x": 613.57,
          "y": 301.2,
          "pinned": false
        },
        "term:collective blame": {
          "x": 371.34,
          "y": 236.63,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4466.51,
        "score": 4466.507039051932
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:41:35.497Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-grammar-of-genocide",
      "puzzleRevision": "fnv1a32:0250f6a3",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 801.39,
          "y": 268.69,
          "pinned": false
        },
        "cluster:1": {
          "x": 419.43,
          "y": 607.23,
          "pinned": false
        },
        "cluster:2": {
          "x": 419.43,
          "y": 188.77,
          "pinned": false
        },
        "cluster:3": {
          "x": 801.39,
          "y": 527.31,
          "pinned": false
        },
        "cluster:4": {
          "x": 183.37,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:pretext": {
          "x": 905.39,
          "y": 398,
          "pinned": false
        },
        "term:moral disengagement": {
          "x": 536.03,
          "y": 329.03,
          "pinned": false
        },
        "term:the banality of evil": {
          "x": 205.23,
          "y": 197.22,
          "pinned": false
        },
        "term:classification": {
          "x": 373.46,
          "y": 472.77,
          "pinned": false
        },
        "term:collective blame": {
          "x": 610.41,
          "y": 567.27,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Lebensraum",
          "Year Zero",
          "Strategic Objective No. 3",
          "Turkification"
        ],
        "cluster:1": [
          "Untermenschen",
          "inyenzi",
          "harmful microbes",
          "genetically deformed"
        ],
        "cluster:2": [
          "Sonderbehandlung",
          "smash",
          "Directive 7",
          "relocation"
        ],
        "cluster:3": [
          "the stab-in-the-back myth",
          "Naser Orić's raids",
          "hidden enemies"
        ],
        "cluster:4": [
          "the Wannsee Conference",
          "the Interahamwe",
          "Drina Corps",
          "the Tehcir Law"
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
        "totalLength": 929.0155832487587
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:41:38.505Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-grammar-of-genocide",
      "puzzleRevision": "fnv1a32:0250f6a3",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Lebensraum": {
          "x": 249.54,
          "y": 22
        },
        "term:Year Zero": {
          "x": 394.9,
          "y": 22
        },
        "term:Strategic Objective No. 3": {
          "x": 644.31,
          "y": 22
        },
        "term:Turkification": {
          "x": 815.99,
          "y": 22
        },
        "term:Untermenschen": {
          "x": 493.28,
          "y": 598
        },
        "term:inyenzi": {
          "x": 381.46,
          "y": 598
        },
        "term:harmful microbes": {
          "x": 258.59,
          "y": 597.69
        },
        "term:genetically deformed": {
          "x": 94.42,
          "y": 577.82
        },
        "term:Sonderbehandlung": {
          "x": 778.91,
          "y": 319.56
        },
        "term:smash": {
          "x": 823.23,
          "y": 126.73
        },
        "term:Directive 7": {
          "x": 905.35,
          "y": 183.19
        },
        "term:relocation": {
          "x": 908.5,
          "y": 300.69
        },
        "term:the stab-in-the-back myth": {
          "x": 98.75,
          "y": 384.4
        },
        "term:Naser Orić's raids": {
          "x": 76.7,
          "y": 175.58
        },
        "term:hidden enemies": {
          "x": 123.29,
          "y": 32.22
        },
        "term:the Wannsee Conference": {
          "x": 607.01,
          "y": 315.94
        },
        "term:the Interahamwe": {
          "x": 892.75,
          "y": 598
        },
        "term:Drina Corps": {
          "x": 761.73,
          "y": 598
        },
        "term:the Tehcir Law": {
          "x": 628.78,
          "y": 598
        },
        "term:pretext": {
          "x": 325.33,
          "y": 117.68
        },
        "term:moral disengagement": {
          "x": 429.98,
          "y": 347.22
        },
        "term:the banality of evil": {
          "x": 877,
          "y": 444.15
        },
        "term:classification": {
          "x": 536.57,
          "y": 467.71
        },
        "term:collective blame": {
          "x": 272.75,
          "y": 428.19
        },
        "cluster:0": {
          "x": 477.41,
          "y": 153.46
        },
        "cluster:1": {
          "x": 400.24,
          "y": 500.04
        },
        "cluster:2": {
          "x": 715.17,
          "y": 179.92
        },
        "cluster:3": {
          "x": 260.68,
          "y": 234.97
        },
        "cluster:4": {
          "x": 707.47,
          "y": 467.95
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:41:41.678Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:41:31.976Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
