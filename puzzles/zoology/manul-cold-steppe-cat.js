// Generated from content/puzzles/manul-cold-steppe-cat.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "manul-cold-steppe-cat",
  "title": "The Cold-Steppe Cat",
  "category": "zoology",
  "info": {
    "text": "Pallas's cat (Otocolobus manul), a wild cat shaped by the cold, treeless steppes of Central Asia.",
    "citations": [
      {
        "title": "Mammals of the Soviet Union, Volume II, Part 2",
        "author": "V. G. Heptner & N. P. Sludskii",
        "publisher": "Smithsonian Institution Libraries",
        "year": "1992"
      },
      {
        "title": "Pallas's cat — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Pallas%27s_cat"
      },
      {
        "title": "Ecological niche models reveal divergent habitat use of Pallas's cat in the Eurasian cold steppes",
        "author": "N. Lorestani, M.-R. Hemami, A. Rezvani, M. Ahmadi",
        "publisher": "Ecology and Evolution",
        "year": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36532134/"
      },
      {
        "title": "Dietary Differentiation Mitigates Interspecific Interference Competition Between Sympatric Pallas's Cats (Otocolobus manul) and Red Foxes (Vulpes vulpes)",
        "author": "D. Wang, Q. Li, J. Gao, L. Hou, Y. Zou, X. Lian",
        "publisher": "Animals",
        "year": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40362082/"
      }
    ]
  },
  "clusters": [
    {
      "id": "dressed-for-cold",
      "name": "Dressed for deep cold",
      "color": "teal",
      "fact": "The coldest winters of any cat's range built the densest coat in the family — and a body that only looks too big for it.",
      "terms": [
        "densest fur of any cat",
        "thick, black-ringed tail",
        "denser winter coat",
        "house-cat body under the fluff"
      ],
      "seeds": [
        "densest fur of any cat",
        "thick, black-ringed tail"
      ],
      "termInfo": {
        "densest fur of any cat": "Up to 9,000 hairs per cm², with underfur 40 mm long and guard hairs up to 69 mm.",
        "thick, black-ringed tail": "A thick grey tail with seven narrow black rings and a black tip.",
        "denser winter coat": "In winter the fur turns greyer and denser, with fewer visible markings than in summer.",
        "house-cat body under the fluff": "About the size of a domestic cat. A stocky posture and long, dense fur make it look stout and plush."
      },
      "info": "Fur figures follow Heptner & Sludskii (1992), via the Wikipedia species account."
    },
    {
      "id": "built-low",
      "name": "Built low for open ground",
      "color": "blue",
      "fact": "A flat-faced, low-eared silhouette for hunting treeless ground: peer over rocks without showing yourself, then strike at the burrow exit.",
      "terms": [
        "low-set rounded ears",
        "flat face, short nose",
        "round pupils, not slits",
        "grey-ochre camouflage"
      ],
      "seeds": [
        "low-set rounded ears",
        "flat face, short nose"
      ],
      "termInfo": {
        "low-set rounded ears": "Set low on the sides of the head, so the cat can peer over a rock and show only a small part of its head above the eyes.",
        "flat face, short nose": "A rounded skull with a short nasal bone gives the manul its flat-faced look.",
        "round pupils, not slits": "In sunlight its pupils shrink to small round disks rather than slits, a trait shared with the puma, jaguarundi and cheetah.",
        "grey-ochre camouflage": "Light grey fur with pale yellowish-ochre tints blends into dry grass and scree."
      },
      "info": "Skull and pupil observations follow Pocock (1907), via the Wikipedia species account."
    },
    {
      "id": "cold-steppe-home",
      "name": "The cold steppe home",
      "color": "amber",
      "fact": "Arid, treeless high country from the Caucasus to the Tibetan Plateau, bounded by snow it cannot stalk beneath — shelter is rocks and borrowed burrows.",
      "terms": [
        "high, treeless cold steppe",
        "−50 °C winters",
        "only shallow snow (under 20 cm)",
        "rocky outcrops for shelter",
        "dens in old marmot burrows"
      ],
      "seeds": [
        "high, treeless cold steppe",
        "−50 °C winters"
      ],
      "termInfo": {
        "high, treeless cold steppe": "Montane grasslands and shrublands from the Caucasus to the Tibetan Plateau, recorded as high as 5,050 m.",
        "−50 °C winters": "Winters fall to −50 °C, and temperatures can swing by 80 °C over a year.",
        "only shallow snow (under 20 cm)": "It lives only where continuous snow cover stays below 15–20 cm. Deeper snow marks the edge of its range.",
        "rocky outcrops for shelter": "Caves and rock crevices give shelter on otherwise open ground.",
        "dens in old marmot burrows": "Marmot burrows, alongside caves and rock crevices, serve as shelter."
      },
      "info": "Range and habitat limits from the Wikipedia species account; niche modelling in Lorestani et al. (2022)."
    },
    {
      "id": "pika-hunter",
      "name": "The pika hunter",
      "color": "magenta",
      "fact": "A small-mammal specialist: watch the pika colony exits, stalk close, pounce — and rake voles straight out of shallow burrows when pikas run thin.",
      "terms": [
        "pikas as staple prey",
        "ambush at burrow exits",
        "raking voles out of shallow burrows"
      ],
      "seeds": [
        "pikas as staple prey",
        "ambush at burrow exits"
      ],
      "termInfo": {
        "pikas as staple prey": "Scat studies find pikas, especially the Daurian pika, foremost in its diet.",
        "ambush at burrow exits": "It catches small mammals by stalking them or by waiting in ambush near the exits of their burrows.",
        "raking voles out of shallow burrows": "It also pulls rodents out of shallow burrows with its paws. Where Brandt's voles boom, they dominate its diet."
      },
      "info": "Diet from scat studies summarized in the Wikipedia species account; sympatric-prey differentiation in Wang et al. (2025)."
    }
  ],
  "bridges": [
    {
      "id": "a-continental-winter",
      "term": "a continental winter",
      "clusters": [
        2,
        0
      ],
      "fact": "Winter at −50 °C within an 80 °C annual swing is the selection pressure behind the densest coat in the cat family, grown denser and greyer each winter."
    },
    {
      "id": "nowhere-to-hide",
      "term": "nowhere to hide",
      "clusters": [
        2,
        1
      ],
      "fact": "Treeless steppe offers nothing to hide behind — ears set low on the skull let the manul peer over a rock showing only its eyes, while grey-ochre fur melts into the scree."
    },
    {
      "id": "dens-beside-the-larder",
      "term": "dens beside the larder",
      "clusters": [
        2,
        3
      ],
      "fact": "The manul lives where pika and rodent colonies meet rocky cover: dens sit within a short stalk of the larder, and where pikas disappear the cat cannot follow."
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "manul-under-pressure",
        "reason": "The sequel explains the cost of the specialization this board celebrates: an isolated lineage, a life timed to one short summer, and a prey base people are poisoning."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Built by the cold steppe",
    "summary": "How one harsh habitat explains the manul's coat, shape and hunting.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "**Pallas's cat** (*Otocolobus manul*), or manul, is a wild cat about the size of a house cat. It lives in the high, dry grasslands of Central Asia, from the Caucasus to the Tibetan Plateau. Winters there fall to −50 °C, there are no trees, and shelter means a rock crevice or another animal's burrow. Nearly every feature of the manul makes sense as an answer to that place.\r\n\r\n## A coat for a continental winter\r\n\r\nThe manul has the densest fur of any cat, up to 9,000 hairs per square centimetre, and in winter its coat grows greyer and denser still. Under all that fur is a body no bigger than a house cat's; the manul looks stout and plush mostly because of its coat. The temperature can swing by 80 °C over a year, and the coat is built for the coldest end of that range.\r\n\r\n## A shape for open ground\r\n\r\nOn treeless steppe there is nothing to hide behind, so the cat's body has to do the hiding. Its rounded ears sit low on the sides of a flat, short-nosed head, so it can peer over a rock while showing little more than its eyes. Grey fur tinged with ochre blends into dry grass and scree. Even its eyes are unusual for a small cat: in bright light the pupils close to small round disks, not slits.\r\n\r\n## A home with hard edges\r\n\r\nThe manul's range is set by cold, by cover and by snow. It stays where snow lies shallow, under about 15–20 cm. It shelters in caves, rock crevices and marmot burrows, in places where that shelter sits close to colonies of small burrowing mammals.\r\n\r\n## A hunter of pikas\r\n\r\nThose colonies are its food. The manul is a specialist hunter of small mammals, above all pikas. It stalks them or waits in ambush near the exits of their burrows, and it pulls voles and other rodents out of shallow burrows with its paws. In years when voles boom, they can dominate its diet.\r\n\r\n## One place, one animal\r\n\r\nThe coat answers the cold, the low shape answers the open ground, and the hunt follows the burrowing animals whose colonies also give the manul shelter. That close fit is also a weakness: where its prey disappears, the manul cannot simply move on to something else."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Kilo Code (GLM 5.3 Flash)",
        "reasoning": "high"
      },
      {
        "name": "Claude Code (Opus 5.5)",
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
      "puzzleId": "manul-cold-steppe-cat",
      "puzzleRevision": "fnv1a32:f0eac79b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:densest fur of any cat": {
          "x": 269.33,
          "y": 420.15,
          "pinned": false
        },
        "term:thick, black-ringed tail": {
          "x": 163.68,
          "y": 597,
          "pinned": false
        },
        "term:denser winter coat": {
          "x": 537.92,
          "y": 476.61,
          "pinned": false
        },
        "term:house-cat body under the fluff": {
          "x": 381.57,
          "y": 597,
          "pinned": false
        },
        "term:low-set rounded ears": {
          "x": 711.72,
          "y": 433.21,
          "pinned": false
        },
        "term:flat face, short nose": {
          "x": 871.85,
          "y": 380.89,
          "pinned": false
        },
        "term:round pupils, not slits": {
          "x": 657.26,
          "y": 597,
          "pinned": false
        },
        "term:grey-ochre camouflage": {
          "x": 839.28,
          "y": 556.85,
          "pinned": false
        },
        "term:high, treeless cold steppe": {
          "x": 517.61,
          "y": 172.94,
          "pinned": false
        },
        "term:−50 °C winters": {
          "x": 590.92,
          "y": 23,
          "pinned": false
        },
        "term:only shallow snow (under 20 cm)": {
          "x": 780.65,
          "y": 23,
          "pinned": false
        },
        "term:rocky outcrops for shelter": {
          "x": 740.99,
          "y": 243.07,
          "pinned": false
        },
        "term:dens in old marmot burrows": {
          "x": 371.14,
          "y": 23,
          "pinned": false
        },
        "term:pikas as staple prey": {
          "x": 136.99,
          "y": 249.79,
          "pinned": false
        },
        "term:ambush at burrow exits": {
          "x": 91.3,
          "y": 421.92,
          "pinned": false
        },
        "term:raking voles out of shallow burrows": {
          "x": 132.25,
          "y": 28.63,
          "pinned": false
        },
        "term:a continental winter": {
          "x": 432.27,
          "y": 345.9,
          "pinned": false
        },
        "term:nowhere to hide": {
          "x": 590.07,
          "y": 334.25,
          "pinned": false
        },
        "term:dens beside the larder": {
          "x": 313.06,
          "y": 211.14,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4334.74,
        "score": 4334.744545307199
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:26:05.985Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "manul-cold-steppe-cat",
      "puzzleRevision": "fnv1a32:f0eac79b",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 225.02,
          "pinned": false
        },
        "cluster:1": {
          "x": 823.92,
          "y": 398,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 570.98,
          "pinned": false
        },
        "cluster:3": {
          "x": 226.08,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:a continental winter": {
          "x": 499.13,
          "y": 387.28,
          "pinned": false
        },
        "term:nowhere to hide": {
          "x": 748,
          "y": 558.03,
          "pinned": false
        },
        "term:dens beside the larder": {
          "x": 279.37,
          "y": 580.65,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "densest fur of any cat",
          "thick, black-ringed tail",
          "denser winter coat",
          "house-cat body under the fluff"
        ],
        "cluster:1": [
          "low-set rounded ears",
          "flat face, short nose",
          "round pupils, not slits",
          "grey-ochre camouflage"
        ],
        "cluster:2": [
          "high, treeless cold steppe",
          "−50 °C winters",
          "only shallow snow (under 20 cm)",
          "rocky outcrops for shelter",
          "dens in old marmot burrows"
        ],
        "cluster:3": [
          "pikas as staple prey",
          "ambush at burrow exits",
          "raking voles out of shallow burrows"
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
        "totalLength": 324.36920726618007
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:26:08.738Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "manul-cold-steppe-cat",
      "puzzleRevision": "fnv1a32:f0eac79b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:densest fur of any cat": {
          "x": 419.81,
          "y": 136.36
        },
        "term:thick, black-ringed tail": {
          "x": 726.27,
          "y": 22
        },
        "term:denser winter coat": {
          "x": 580.91,
          "y": 80.7
        },
        "term:house-cat body under the fluff": {
          "x": 248.49,
          "y": 22
        },
        "term:low-set rounded ears": {
          "x": 780.04,
          "y": 349.45
        },
        "term:flat face, short nose": {
          "x": 726.27,
          "y": 150.5
        },
        "term:round pupils, not slits": {
          "x": 867.55,
          "y": 598
        },
        "term:grey-ochre camouflage": {
          "x": 873.85,
          "y": 75.33
        },
        "term:high, treeless cold steppe": {
          "x": 680.46,
          "y": 397.47
        },
        "term:−50 °C winters": {
          "x": 428.16,
          "y": 263.05
        },
        "term:only shallow snow (under 20 cm)": {
          "x": 483.64,
          "y": 598
        },
        "term:rocky outcrops for shelter": {
          "x": 619.22,
          "y": 446.36
        },
        "term:dens in old marmot burrows": {
          "x": 262.93,
          "y": 598
        },
        "term:pikas as staple prey": {
          "x": 112.12,
          "y": 168.51
        },
        "term:ambush at burrow exits": {
          "x": 89.3,
          "y": 557.82
        },
        "term:raking voles out of shallow burrows": {
          "x": 130.25,
          "y": 396.4
        },
        "term:a continental winter": {
          "x": 574.58,
          "y": 237.48
        },
        "term:nowhere to hide": {
          "x": 624.6,
          "y": 318.86
        },
        "term:dens beside the larder": {
          "x": 312.32,
          "y": 302.21
        },
        "cluster:0": {
          "x": 462.25,
          "y": 22
        },
        "cluster:1": {
          "x": 861.25,
          "y": 275.26
        },
        "cluster:2": {
          "x": 448.56,
          "y": 397.47
        },
        "cluster:3": {
          "x": 315.89,
          "y": 447.38
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T02:26:11.530Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T02:26:03.147Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
