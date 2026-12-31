// Generated from content/puzzles/beyond-simple-dominance.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "beyond-simple-dominance",
  "title": "Beyond Dominance — Allele Relationships, Gene Interactions, and Complex Traits",
  "category": "biology",
  "subcategories": {
    "biology": "genetics"
  },
  "info": {
    "text": "This board teaches what happens when allele relationships stop being simply dominant or recessive — incomplete dominance, codominance, multiple alleles, lethal alleles — and when gene relationships complicate phenotypes: epistasis and its bent ratios, polygenic traits, and pleiotropy.",
    "citations": [
      {
        "title": "Biology 2e, §12.2 Characteristics and Traits",
        "author": "Fowler, Samantha; Roush, Rebecca; Wise, James",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits"
      },
      {
        "title": "Biology 2e, §12.3 Laws of Inheritance",
        "author": "Fowler, Samantha; Roush, Rebecca; Wise, James",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance"
      },
      {
        "title": "Biology 2e, §12.1 Mendel’s Experiments and the Laws of Probability",
        "author": "Fowler, Samantha; Roush, Rebecca; Wise, James",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability"
      },
      {
        "title": "14.20: Pleiotropy and Human Disorders (Biology for Majors I)",
        "author": "Lumen Learning",
        "publisher": "LibreTexts",
        "url": "https://bio.libretexts.org/Courses/Lumen_Learning/Biology_for_Majors_I_(Lumen)/14%3A_Module_12-_Trait_Inheritance/14.20%3A_Pleiotropy_and_Human_Disorders"
      }
    ]
  },
  "clusters": [
    {
      "id": "dominance-relationships",
      "name": "The heterozygote's three looks",
      "color": "teal",
      "fact": "With complete dominance the heterozygote looks like the homozygous dominant; with incomplete dominance it is intermediate — red × white snapdragons make pink; with codominance both alleles express at once — M and N molecules on one red blood cell.",
      "terms": [
        "complete dominance",
        "incomplete dominance",
        "codominance"
      ],
      "seeds": [
        "complete dominance",
        "codominance"
      ],
      "termInfo": {
        "complete dominance": "The heterozygote shows the dominant allele’s trait exactly as the homozygote does — YY and Yy are indistinguishable by look.",
        "incomplete dominance": "The heterozygote is intermediate between the two homozygotes — red × white snapdragons give pink CRCW, and the F2 shows a 1:2:1 phenotype ratio.",
        "codominance": "Both alleles of the heterozygote are expressed simultaneously and distinctly — the LᴼLᵆ blood type carries M and N molecules on the same cell."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
            "label": "OpenStax Biology 2e §12.2"
          }
        ]
      }
    },
    {
      "id": "multiple-alleles",
      "name": "Many alleles per gene",
      "color": "blue",
      "fact": "A population can carry many alleles of one gene even though each individual still holds just two, and the alleles can stack into a dominance hierarchy — the rabbit C series runs full color over chinchilla over Himalayan over albino.",
      "terms": [
        "multiple alleles",
        "allelic series"
      ],
      "seeds": [
        "multiple alleles"
      ],
      "termInfo": {
        "multiple alleles": "More than two allele forms of one gene exist in a population, though any individual carries at most two — ABO blood types are the familiar human case.",
        "allelic series": "A ranked dominance hierarchy among a gene’s alleles — rabbit coat color runs C (full) over cch (chinchilla) over ch (Himalayan) over c (albino)."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
            "label": "OpenStax Biology 2e §12.2"
          }
        ]
      }
    },
    {
      "id": "lethality",
      "name": "Genotypes that die",
      "color": "amber",
      "fact": "Lethal alleles delete a genotypic class from the offspring count: a recessive lethal such as Drosophila Curly wing leaves only heterozygotes in a 2:1 survivor ratio, while a dominant lethal such as Huntington disease kills the heterozygote too and persists only because onset follows reproduction.",
      "terms": [
        "recessive lethal",
        "dominant lethal"
      ],
      "seeds": [
        "recessive lethal"
      ],
      "termInfo": {
        "recessive lethal": "An allele fatal only in the homozygote: heterozygotes survive, and self-crosses give a 2:1 ratio among live offspring — Drosophila Curly wing is the classic.",
        "dominant lethal": "An allele fatal even in the heterozygote; it persists in a population only when disease onset follows reproductive age, as in Huntington disease."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
            "label": "OpenStax Biology 2e §12.2"
          }
        ]
      }
    },
    {
      "id": "epistasis",
      "name": "Genes masking genes",
      "color": "magenta",
      "fact": "Epistasis puts dominance one level up: one gene's alleles mask or modify another gene's expression, and the dihybrid ratio bends — 9:3:4 when the pigment gene C is recessively epistatic to agouti in mice, 12:3:1 when the squash W gene is dominantly epistatic.",
      "terms": [
        "epistasis",
        "epistatic gene",
        "hypostatic gene",
        "recessive epistasis",
        "dominant epistasis"
      ],
      "seeds": [
        "epistasis",
        "epistatic gene"
      ],
      "termInfo": {
        "epistasis": "One gene’s alleles mask or modify another gene’s expression, bending the dihybrid phenotype ratio below its 9:3:3:1 baseline.",
        "epistatic gene": "The masking gene in an epistatic pair — the C pigment gene in mice, whose cc genotype hides whatever the agouti A gene says.",
        "hypostatic gene": "The masked gene in an epistatic pair — its expression depends on what the epistatic gene’s alleles allow.",
        "recessive epistasis": "Epistasis in which the epistatic gene must be homozygous recessive to mask — mice give 9 agouti : 3 solid : 4 albino.",
        "dominant epistasis": "Epistasis in which one dominant allele does the masking — summer squash fruit color gives 12 white : 3 yellow : 1 green."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance",
            "label": "OpenStax Biology 2e §12.3"
          }
        ]
      }
    },
    {
      "id": "complex-traits",
      "name": "Many genes to a trait, one gene to many",
      "color": "olive",
      "fact": "Polygenic inheritance stacks many genes onto one trait — human height, skin color — to produce continuous variation across a population, while pleiotropy runs the other way: one gene touching many traits, as in Marfan syndrome's skeleton, eye, and aorta.",
      "terms": [
        "polygenic inheritance",
        "continuous variation",
        "pleiotropy"
      ],
      "seeds": [
        "polygenic inheritance",
        "continuous variation"
      ],
      "termInfo": {
        "polygenic inheritance": "Many genes contributing additively to one trait — human height and skin color — each Mendelian gene a small dial.",
        "continuous variation": "The smooth spread of phenotypes across a population that polygenic traits produce, instead of Mendel’s neat either/or classes.",
        "pleiotropy": "One gene affecting multiple, seemingly unrelated traits — Marfan syndrome’s FBN1 reshapes skeleton, eyes, and aorta alike."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability",
            "label": "OpenStax Biology 2e §12.1"
          },
          {
            "href": "https://bio.libretexts.org/Courses/Lumen_Learning/Biology_for_Majors_I_(Lumen)/14%3A_Module_12-_Trait_Inheritance/14.20%3A_Pleiotropy_and_Human_Disorders",
            "label": "Lumen §14.20 Pleiotropy and Human Disorders"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "mn-blood-groups",
      "term": "MN blood groups",
      "clusters": [
        0,
        1
      ],
      "fact": "The MN blood groups do both jobs at once: Lᴼ and Lᵆ are multiple alleles of one gene, and the LᴼLᵆ heterozygote expresses both molecules simultaneously — codominance in action.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
            "label": "OpenStax Biology 2e §12.2"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "codominance",
        "multiple alleles"
      ]
    },
    {
      "id": "genotypic-ratio",
      "term": "genotypic ratio",
      "clusters": [
        0,
        2
      ],
      "fact": "The monohybrid 1:2:1 genotype ratio is where these stories meet: incomplete dominance spreads it across three visible classes, while a recessive lethal deletes the homozygous class from it, leaving the 2:1 ratio among survivors.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits",
            "label": "OpenStax Biology 2e §12.2"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "incomplete dominance",
        "recessive lethal"
      ]
    }
  ],
  "lenses": [
    {
      "id": "pink-versus-both",
      "prompt": "In snapdragons, red × white gives pink flowers; in MN blood typing, one cell shows both M and N molecules. Which two terms name these two heterozygote outcomes?",
      "explanation": "Pink snapdragons are incomplete dominance — the heterozygote is intermediate; MN blood typing is codominance — both alleles express distinctly. Complete dominance is the baseline these two outcomes contrast with, not an answer.",
      "label": "Pink versus both",
      "targets": [
        "incomplete dominance",
        "codominance"
      ]
    },
    {
      "id": "coat-color-hierarchy",
      "prompt": "Rabbit breeders see four coat phenotypes from one gene’s alleles. Which two terms name the population property and its ranked structure?",
      "explanation": "Four alleles of one gene in the population is multiple alleles; their ranked dominance (full over chinchilla over Himalayan over albino) is the allelic series. Each rabbit still carries only two of the four alleles — the ladder is population-level.",
      "label": "The coat-color ladder",
      "targets": [
        "multiple alleles",
        "allelic series"
      ]
    },
    {
      "id": "who-dies-when",
      "prompt": "Which pair names the allele class that kills only homozygotes (leaving a 2:1 survivor ratio) and the class that kills heterozygotes too (persisting only when onset follows reproduction)?",
      "explanation": "A recessive lethal — Curly wing — kills only yy homozygotes, so survivors are 2:1; a dominant lethal — Huntington disease — kills the heterozygote too, so it can only persist when symptoms start after childbearing. Codominance is an expression pattern, not lethality.",
      "label": "Who dies, and when",
      "targets": [
        "recessive lethal",
        "dominant lethal"
      ]
    },
    {
      "id": "masking-in-mice",
      "prompt": "In the mouse cross, cc mice are albino whatever their agouti gene says. Which two terms name the masking roles, and which named variant is this 9:3:4 case?",
      "explanation": "The C gene is the epistatic gene (the masker); the A gene is the hypostatic gene (the masked); because only the homozygous recessive cc does the masking, this is recessive epistasis. Dominant epistasis — the squash 12:3:1 — needs only one dominant allele to mask, so it does not answer.",
      "label": "Masking in mice",
      "targets": [
        "epistatic gene",
        "hypostatic gene",
        "recessive epistasis"
      ]
    },
    {
      "id": "opposite-mappings",
      "prompt": "Which two terms name the opposite directions of gene-to-trait mapping — many genes building one trait, and one gene touching many traits?",
      "explanation": "Polygenic inheritance runs many genes into one trait (height, skin color); pleiotropy runs one gene out to many traits (Marfan syndrome). Continuous variation is the visible spread polygenic traits produce — the outcome, not either mapping direction.",
      "label": "Opposite mappings",
      "targets": [
        "polygenic inheritance",
        "pleiotropy"
      ]
    },
    {
      "id": "twice-used-ideas",
      "prompt": "Which two of this board’s spanning concepts answer these: the one example that is multiple alleles and codominance at once, and the ratio that incomplete dominance spreads and a recessive lethal prunes?",
      "explanation": "The MN blood groups are simultaneously a multiple-alleles system and a codominance expression pattern; the monohybrid genotypic ratio 1:2:1 is spread across three visible classes by incomplete dominance and pruned to 2:1 survivors by a recessive lethal. Epistasis is a third relationship, but it is neither of these.",
      "label": "Ideas used twice",
      "targets": [
        "MN blood groups",
        "genotypic ratio"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "See where Mendel’s ratios bend, where genes physically sit, and how blood-type genetics becomes clinical transfusion medicine."
    },
    "entries": [
      {
        "id": "mendelian-inheritance",
        "reason": "This board’s incomplete dominance and epistasis bend the 3:1 and 9:3:3:1 ratios that board derives from segregation and independent assortment — pair them to see when Mendel’s ratios stop being Mendel’s."
      },
      {
        "id": "chromosomal-inheritance",
        "reason": "Allelic series and lethal alleles live at loci on chromosomes; that board explains where genes sit and how linkage and recombination reshape their transmission."
      },
      {
        "id": "blood-groups-and-transfusion",
        "reason": "Multiple alleles explain blood-type genetics here; that board carries the clinical transfusion-compatibility story this board deliberately leaves out."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "When the Ratios Bend: Beyond Simple Dominance",
    "summary": "What inheritance looks like when heterozygotes blend or co-express, genes carry ladders of alleles or kill their carriers, genes mask genes in epistasis, and complex traits emerge from many genes building one trait and one gene touching many.",
    "estimatedMinutes": 8,
    "content": {
      "mediaType": "text/markdown",
      "text": "Mendel's peas gave genetics its clean core: two alleles per gene, and in any mismatched pair, one wins outright. That core still holds — but it is a special case. Widen the lens and the ratios start to bend: heterozygotes that blend their parents' colors or express both at once, genes carrying whole ladders of alleles, alleles that kill their carriers, genes that mask other genes, and traits built by dozens of genes at once. This board walks through what happens beyond simple dominance.\n\n## What the heterozygote shows\n\nDominance is a relationship between two alleles, not a property a gene owns — and the relationship comes in three flavors. Under **complete dominance**, the heterozygote is indistinguishable from the homozygous dominant: YY and Yy peas both look yellow. Under **incomplete dominance**, the heterozygote lands in between: crossing red snapdragons with white ones gives pink, and letting the pink hybrids self-fertilize produces a visible 1:2:1 ratio of red, pink, and white — the genotypic ratio and the phenotypic ratio become the same thing, because no allele hides the other.\n\n::: {.sidebar .example}\nUnder **codominance**, neither allele blends nor hides: both speak at once. In the MN human blood group system, one gene has alleles Lᴼ and Lᵆ; the LᴼLᵆ heterozygote places both M and N molecules on every red blood cell. The F2 again shows three classes — but each class expresses what it has, no intermediates.\n:::\n\nNotice what all three have in common: the underlying segregation is untouched. What changes is how the heterozygote's pair translates into a visible trait.\n\n## Two alleles each — but many per gene\n\nMendel's peas offered exactly two forms per character; most genes offer more. A population can carry **multiple alleles** of one gene — four in the rabbit coat-color series — even though any individual rabbit still carries only two of them. And the alleles can line up into an **allelic series**, a dominance ladder: C for full color dominates cch (chinchilla), which dominates ch (Himalayan), which dominates c (albino). Human ABO blood types work the same way — three alleles, two of them codominant — which is why one gene yields four blood types.\n\n## Alleles that kill\n\nSome alleles remove a genotype class from the count entirely. A **recessive lethal** is fatal only in homozygotes: heterozygotes survive — and, like Drosophila with its Curly wing allele, look perfectly normal — but a cross between two carriers produces no live homozygous class, and the surviving offspring fall into a 2:1 ratio instead of the expected 1:2:1. A **dominant lethal** is even harsher: it kills the heterozygote too, so it can persist in a population only when its effects come after reproduction — Huntington disease, whose allele is inexorable in anyone who carries it but strikes decades into adult life.\n\n## Genes masking genes\n\nDominance is a relationship between alleles of one gene. Step up one level and genes relate to each other the same way: in **epistasis**, one gene's alleles mask or modify another gene's expression. The masker is the **epistatic gene**, the masked one the **hypostatic gene**. In the classic mouse coat example, one gene decides pigment color (agouti or solid) and a second decides whether pigment exists at all: cc mice are albino no matter what their agouti gene says. Because only the homozygous recessive cc masks, this is **recessive epistasis**, and the dihybrid ratio bends from 9:3:3:1 to 9 agouti : 3 solid : 4 albino. When a single dominant allele does the masking — summer squash fruit color, where W makes white fruit whatever the second gene says — that is **dominant epistasis**, and the ratio bends to 12:3:1. The laws still run underneath; the ratios are simply being edited by gene-to-gene censorship.\n\n::: {.note .insight}\nRead the bent ratios as a diagnostic, not a surprise. A 1:2:1 means the heterozygote is visible on its own; 2:1 means a genotype class died; 9:3:4 means a recessive genotype somewhere switched another gene off. Mendel's ratios are the baseline — every departure has a mechanism, and the mechanism is legible in the numbers.\n:::\n\n## Many genes to a trait, one gene to many\n\nMendel chose characters that come in neat either/or classes. Most traits do not. **Polygenic inheritance** builds one trait out of many genes, each contributing a small push — human height, skin color, blood pressure — and the population-wide result is **continuous variation**: a smooth bell of phenotypes rather than discrete classes. The more genes involved, the smoother the spread and the easier it is to mistake blending for heredity — which is exactly what Mendel's contemporaries did.\n\nPleiotropy runs in the opposite direction: **pleiotropy** is one gene affecting many, seemingly unrelated traits. Marfan syndrome comes from a mutation in one gene, FBN1, whose protein forms elastic fibrils in connective tissue — and because that tissue is everywhere, one mutation reshapes the skeleton (tall, thin build), the eyes (lens dislocation), and the aorta (bulging and rupture) at once. Even Mendel's own peas carried a pleiotropic gene: the flower-color allele he tracked also tinted seed coats and leaf axils — one pigment regulator, three visible effects.\n\n## The ratio as a way of seeing\n\nNone of these mechanisms repealed Mendel's laws. Segregation and independent assortment keep running underneath every bent ratio; what changes is how genotypes map to visible traits, and sometimes whether they survive to be counted at all. That is the quiet power the ratio-reading habit gives you: the F2 numbers are not just bookkeeping — they are a diagnosis of the relationship underneath, from a hidden recessive to a masked gene to a trait assembled by a hundred small dials."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode",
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
      "puzzleId": "beyond-simple-dominance",
      "puzzleRevision": "fnv1a32:b533d907",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:complete dominance": {
          "x": 500.48,
          "y": 597,
          "pinned": false
        },
        "term:incomplete dominance": {
          "x": 442.28,
          "y": 439.74,
          "pinned": false
        },
        "term:codominance": {
          "x": 361.13,
          "y": 597,
          "pinned": false
        },
        "term:multiple alleles": {
          "x": 145.88,
          "y": 480.8,
          "pinned": false
        },
        "term:allelic series": {
          "x": 147.17,
          "y": 338.32,
          "pinned": false
        },
        "term:recessive lethal": {
          "x": 382.05,
          "y": 217.87,
          "pinned": false
        },
        "term:dominant lethal": {
          "x": 274.01,
          "y": 120.2,
          "pinned": false
        },
        "term:epistasis": {
          "x": 751.07,
          "y": 136.14,
          "pinned": false
        },
        "term:epistatic gene": {
          "x": 710.01,
          "y": 23,
          "pinned": false
        },
        "term:hypostatic gene": {
          "x": 858.2,
          "y": 197.75,
          "pinned": false
        },
        "term:recessive epistasis": {
          "x": 720.34,
          "y": 268.81,
          "pinned": false
        },
        "term:dominant epistasis": {
          "x": 618.06,
          "y": 139.91,
          "pinned": false
        },
        "term:polygenic inheritance": {
          "x": 871.85,
          "y": 490.77,
          "pinned": false
        },
        "term:continuous variation": {
          "x": 702.54,
          "y": 438.73,
          "pinned": false
        },
        "term:pleiotropy": {
          "x": 833.38,
          "y": 350.29,
          "pinned": false
        },
        "term:MN blood groups": {
          "x": 291.38,
          "y": 487.42,
          "pinned": false
        },
        "term:genotypic ratio": {
          "x": 314.22,
          "y": 346.76,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2447.42,
        "score": 2447.4186383571464
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-13T16:03:17.792Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "beyond-simple-dominance",
      "puzzleRevision": "fnv1a32:b533d907",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 131.95,
          "pinned": false
        },
        "cluster:1": {
          "x": 121.63,
          "y": 260.51,
          "pinned": false
        },
        "cluster:2": {
          "x": 838.37,
          "y": 260.51,
          "pinned": false
        },
        "cluster:3": {
          "x": 701.49,
          "y": 468.52,
          "pinned": false
        },
        "cluster:4": {
          "x": 258.51,
          "y": 468.52,
          "pinned": false
        }
      },
      "bridges": {
        "term:MN blood groups": {
          "x": 300.81,
          "y": 196.23,
          "pinned": false
        },
        "term:genotypic ratio": {
          "x": 685.06,
          "y": 185.51,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "complete dominance",
          "incomplete dominance",
          "codominance"
        ],
        "cluster:1": [
          "multiple alleles",
          "allelic series"
        ],
        "cluster:2": [
          "recessive lethal",
          "dominant lethal"
        ],
        "cluster:3": [
          "epistasis",
          "epistatic gene",
          "hypostatic gene",
          "recessive epistasis",
          "dominant epistasis"
        ],
        "cluster:4": [
          "polygenic inheritance",
          "continuous variation",
          "pleiotropy"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "complete dominance",
          "incomplete dominance",
          "codominance"
        ],
        "cluster:1": [
          "multiple alleles",
          "allelic series"
        ],
        "cluster:2": [
          "recessive lethal",
          "dominant lethal"
        ],
        "cluster:3": [
          "epistasis",
          "hypostatic gene",
          "recessive epistasis",
          "dominant epistasis",
          "epistatic gene"
        ],
        "cluster:4": [
          "pleiotropy",
          "polygenic inheritance",
          "continuous variation"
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
        "totalLength": 501.68192485844907
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-13T16:03:17.813Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "beyond-simple-dominance",
      "puzzleRevision": "fnv1a32:b533d907",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:complete dominance": {
          "x": 384.99,
          "y": 34.03
        },
        "term:incomplete dominance": {
          "x": 539,
          "y": 183.5
        },
        "term:codominance": {
          "x": 708.94,
          "y": 33.02
        },
        "term:multiple alleles": {
          "x": 688.18,
          "y": 250.5
        },
        "term:allelic series": {
          "x": 887.88,
          "y": 217.61
        },
        "term:recessive lethal": {
          "x": 556.62,
          "y": 479.09
        },
        "term:dominant lethal": {
          "x": 805.95,
          "y": 584.97
        },
        "term:epistasis": {
          "x": 520.65,
          "y": 576.96
        },
        "term:epistatic gene": {
          "x": 395.41,
          "y": 583.97
        },
        "term:hypostatic gene": {
          "x": 251.34,
          "y": 579.96
        },
        "term:recessive epistasis": {
          "x": 100.67,
          "y": 572.13
        },
        "term:dominant epistasis": {
          "x": 108.21,
          "y": 444.14
        },
        "term:polygenic inheritance": {
          "x": 331.66,
          "y": 194.84
        },
        "term:continuous variation": {
          "x": 104.27,
          "y": 157.9
        },
        "term:pleiotropy": {
          "x": 236.39,
          "y": 66.09
        },
        "term:MN blood groups": {
          "x": 774.65,
          "y": 128.76
        },
        "term:genotypic ratio": {
          "x": 634.8,
          "y": 374.7
        },
        "cluster:0": {
          "x": 554.03,
          "y": 106.65
        },
        "cluster:1": {
          "x": 829.99,
          "y": 342.25
        },
        "cluster:2": {
          "x": 727.34,
          "y": 519.46
        },
        "cluster:3": {
          "x": 340.85,
          "y": 464.36
        },
        "cluster:4": {
          "x": 205.03,
          "y": 312.23
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-29T07:53:39.163Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-13T16:03:17.756Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
