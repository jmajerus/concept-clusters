// Generated from content/puzzles/mendelian-inheritance.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "mendelian-inheritance",
  "title": "Mendel's Laws — How Traits Travel Through Crosses",
  "category": "biology",
  "subcategories": {
    "biology": "genetics"
  },
  "info": {
    "text": "Mendel turned heredity into arithmetic: paired discrete factors that dominate or stay latent, two laws of transmission, and the ratio-reading, probability-tooling logic that lets offspring counts expose hidden genotypes.",
    "citations": [
      {
        "title": "Biology 2e, §12.1 Mendel’s Experiments and the Laws of Probability",
        "author": "Fowler, Samantha; Roush, Rebecca; Wise, James",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability"
      },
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
      }
    ]
  },
  "clusters": [
    {
      "id": "counting-crosses",
      "name": "Counting crosses",
      "color": "teal",
      "fact": "Mendel started with pea lines that bred true, crossed them deliberately, and tracked the generations P → F1 → F2 so trait counts turned into ratios he could trust across nearly 30,000 plants.",
      "terms": [
        "true-breeding",
        "hybridization",
        "P generation",
        "F1 generation",
        "F2 generation",
        "monohybrid cross",
        "reciprocal cross"
      ],
      "seeds": [
        "true-breeding",
        "monohybrid cross"
      ],
      "termInfo": {
        "true-breeding": "A line that always produces offspring with the parent’s trait when self-fertilized — the starting stocks that made Mendel’s crosses interpretable.",
        "hybridization": "Mating two true-breeding individuals that differ in a trait — the controlled cross at the heart of Mendel’s design.",
        "P generation": "The parental generation of true-breeding plants whose contrasting traits enter the cross.",
        "F1 generation": "The first filial offspring of the P cross; all showed one trait, and the other disappeared.",
        "F2 generation": "Offspring of intercrossed F1 plants; the hidden trait reappeared here at about 3:1.",
        "monohybrid cross": "A cross that follows one trait at a time — the single-character experiment behind the 3:1 ratio.",
        "reciprocal cross": "A paired cross swapping which parent contributes each trait; Mendel’s results never depended on direction."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability",
            "label": "OpenStax Biology 2e §12.1"
          }
        ]
      }
    },
    {
      "id": "discrete-factors",
      "name": "Discrete factors",
      "color": "blue",
      "fact": "Heredity travels as paired unit factors — genes that come in allele variants — and in a pairing, a dominant allele's trait shows while the recessive one stays latent: traits do not blend.",
      "terms": [
        "gene",
        "allele",
        "dominant",
        "recessive"
      ],
      "seeds": [
        "gene",
        "dominant"
      ],
      "termInfo": {
        "gene": "A discrete hereditary unit — Mendel’s “unit factor” — carried in pairs, one copy from each parent.",
        "allele": "One of a gene’s variants; different alleles account for the contrasting forms of a trait.",
        "dominant": "The allele whose trait appears unchanged in the hybrid; it masks the other member of the pair.",
        "recessive": "The allele whose trait becomes latent in the hybrid and reappears when no dominant allele is present."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability",
            "label": "OpenStax Biology 2e §12.1"
          }
        ]
      }
    },
    {
      "id": "segregation",
      "name": "Segregation",
      "color": "amber",
      "fact": "The law of segregation: the two alleles at a gene separate equally into gametes, so every gamete carries exactly one allele, and fertilization restores the pair in the offspring.",
      "terms": [
        "law of segregation",
        "gamete",
        "homozygous",
        "heterozygous"
      ],
      "seeds": [
        "law of segregation",
        "gamete"
      ],
      "termInfo": {
        "law of segregation": "The two alleles at a gene separate equally into gametes, so each parent transmits one allele per gene.",
        "gamete": "A sex cell carrying one allele per gene — the vehicle in which segregated alleles travel to the next generation.",
        "homozygous": "Carrying two identical alleles at a gene (YY or yy) — true-breeding for that trait.",
        "heterozygous": "Carrying two different alleles at a gene (Yy); the hybrid state in which dominance hides the recessive copy."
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
      "id": "reading-ratios",
      "name": "Reading ratios",
      "color": "magenta",
      "fact": "Genotype is the allele pair an organism carries; phenotype is what actually shows. Because YY and Yy look alike, crosses betray hidden genotypes only through their ratios — 1:2:1 genotype, 3:1 phenotype, and 1:1 in a testcross against homozygous recessive.",
      "terms": [
        "genotype",
        "phenotype",
        "testcross"
      ],
      "seeds": [
        "genotype",
        "phenotype"
      ],
      "termInfo": {
        "genotype": "The underlying pair of alleles an organism carries, whether or not they show.",
        "phenotype": "The observable trait expressed by an organism; identical phenotypes can hide different genotypes.",
        "testcross": "A cross to a homozygous recessive partner: all dominant offspring reveals a homozygote; a 1:1 ratio reveals a heterozygote."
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
      "id": "cross-probability",
      "name": "Cross probability",
      "color": "olive",
      "fact": "A Punnett square lays out every equally likely gamete pairing; the product rule multiplies probabilities of independent events (and), the sum rule adds mutually exclusive ones (or).",
      "terms": [
        "Punnett square",
        "product rule",
        "sum rule",
        "forked-line method"
      ],
      "seeds": [
        "Punnett square",
        "product rule"
      ],
      "termInfo": {
        "Punnett square": "A grid of one parent’s gametes against the other’s, listing every equally likely zygote genotype of a cross.",
        "product rule": "The chance that two independent events both occur (“and”) is the product of their probabilities — (3/4)×(3/4) = 9/16 in a dihybrid F2.",
        "sum rule": "The chance of one of several mutually exclusive outcomes (“or”) is their sum — e.g. two ways to show exactly one dominant trait: 3/16 + 3/16 = 3/8.",
        "forked-line method": "A branching diagram that follows each gene’s odds across traits — a visual version of the product rule."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability",
            "label": "OpenStax Biology 2e §12.1"
          }
        ]
      }
    },
    {
      "id": "independent-assortment",
      "name": "Independent assortment",
      "color": "brown",
      "fact": "The law of independent assortment: alleles of different genes sort into gametes independently, so a dihybrid F2 shows the 9:3:3:1 signature — each trait alone still 3:1, and the joint ratio is their product.",
      "terms": [
        "law of independent assortment",
        "dihybrid cross",
        "9:3:3:1 ratio"
      ],
      "seeds": [
        "law of independent assortment",
        "dihybrid cross"
      ],
      "termInfo": {
        "law of independent assortment": "Genes on different chromosome pairs sort into gametes independently; every allele combination is equally likely.",
        "dihybrid cross": "A cross following two traits at once (YyRr × YyRr) — the experiment that tests assortment.",
        "9:3:3:1 ratio": "The dihybrid F2 signature: both dominant, one dominant, the other dominant, both recessive — two 3:1 ratios multiplied together."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance",
            "label": "OpenStax Biology 2e §12.3"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "meiosis",
      "term": "meiosis",
      "clusters": [
        2,
        5
      ],
      "fact": "Both transmission laws are one meiotic behavior seen twice: homologous pairs separate in meiosis I (segregation), and each pair orients randomly at the metaphase plate (independent assortment).",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance",
            "label": "OpenStax Biology 2e §12.3"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "law of segregation",
        "law of independent assortment"
      ],
      "direction": {
        "kind": "outward"
      }
    },
    {
      "id": "probability",
      "term": "probability",
      "clusters": [
        2,
        4
      ],
      "fact": "Equal segregation is what makes a cross a probability experiment: each gamete has an equal chance of carrying either allele, so Punnett boxes are equally likely outcomes that product and sum rules can compound.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability",
            "label": "OpenStax Biology 2e §12.1"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "law of segregation",
        "Punnett square"
      ]
    },
    {
      "id": "phenotypic-ratio",
      "term": "phenotypic ratio",
      "clusters": [
        3,
        5
      ],
      "fact": "Ratios are a cross's readout: 3:1 in a monohybrid F2, 1:1 in a testcross, 9:3:3:1 in a dihybrid F2 — each signature points back to the law and the genotype hidden underneath it.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance",
            "label": "OpenStax Biology 2e §12.3"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "testcross",
        "9:3:3:1 ratio"
      ]
    }
  ],
  "lenses": [
    {
      "id": "vanishing-act",
      "prompt": "Which two terms name the roles that let a trait disappear in the F1 and reappear in the F2?",
      "explanation": "The dominant allele’s trait shows in the hybrid while the recessive one stays latent, so only F2 plants homozygous for it let the trait reappear. Gene and allele are the factors themselves — neither names the shown-versus-hidden relationship.",
      "label": "The vanishing act",
      "targets": [
        "dominant",
        "recessive"
      ]
    },
    {
      "id": "two-genotypes-one-look",
      "prompt": "Two plants both show the dominant phenotype. Which two terms distinguish what their genotypes could be?",
      "explanation": "YY (homozygous) and Yy (heterozygous) look identical under complete dominance, which is exactly why a testcross is needed. Genotype and phenotype name the two levels; dominant names the visible trait, not the hidden possibilities.",
      "label": "Two genotypes, one look",
      "targets": [
        "homozygous",
        "heterozygous"
      ]
    },
    {
      "id": "unmasking-cross",
      "prompt": "Which single cross reliably exposes the hidden allele of a dominant-looking plant?",
      "explanation": "Crossing to a homozygous recessive partner makes every hidden recessive allele visible in the offspring: all dominant offspring means homozygous, a 1:1 ratio means heterozygous. A Punnett square lays out outcomes but is not itself a cross, and a reciprocal cross swaps parent sexes without unmasking anything.",
      "label": "The unmasking cross",
      "targets": [
        "testcross"
      ]
    },
    {
      "id": "odds-tools",
      "prompt": "Which tools can give the probability of one specific dihybrid outcome, such as a wrinkled-green offspring (yyrr)?",
      "explanation": "A 4×4 Punnett square lists the outcome among equally likely pairings; the product rule computes (1/4)×(1/4) = 1/16; the forked-line method follows each gene’s branching odds. The sum rule adds mutually exclusive alternatives — it answers either/or questions such as exactly one dominant trait (3/16 + 3/16), not a single joint outcome.",
      "label": "Tools for the odds",
      "targets": [
        "Punnett square",
        "product rule",
        "forked-line method"
      ]
    },
    {
      "id": "two-trait-signature",
      "prompt": "Which two terms name the two-trait experiment and the signature F2 ratio that revealed independent assortment?",
      "explanation": "YyRr × YyRr is the dihybrid cross, and its F2 shows 9:3:3:1 — the two 3:1 ratios multiplied — evidence the trait pairs sorted independently. The law of independent assortment is the conclusion the ratio supports, and a monohybrid cross yields 3:1, not 9:3:3:1.",
      "label": "The two-trait signature",
      "targets": [
        "dihybrid cross",
        "9:3:3:1 ratio"
      ]
    },
    {
      "id": "one-process-two-laws",
      "prompt": "Which one physical process, seen twice over, underwrites both of Mendel’s transmission laws?",
      "explanation": "In meiosis I, homologous chromosome pairs separate — segregation — and each pair orients randomly at the metaphase plate — independent assortment. One behavior, two laws. Punnett squares and testcrosses model or apply the laws; they do not cause them.",
      "label": "One process, two laws",
      "targets": [
        "meiosis"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "cell-division-and-inheritance",
        "reason": "The meiosis bridge names the chromosome behavior behind segregation and assortment; that board teaches the machinery itself — synapsis, crossing over, and the phases of division that Mendel’s ratios only imply."
      },
      {
        "id": "how-populations-evolve",
        "reason": "Mendel’s laws explain how the gamete reshuffles alleles each generation; that board follows what those allele frequencies do in populations over time."
      },
      {
        "id": "chromosomal-inheritance",
        "reason": "This board's law of segregation and law of independent assortment are meiosis seen as ratios; that board teaches the chromosomes themselves — sex chromosomes, linked genes, and the karyotype accidents of number."
      },
      {
        "id": "beyond-simple-dominance",
        "reason": "This board assumes the dominant allele simply masks the recessive; that board walks through incomplete dominance, codominance, epistasis, and the polygenic traits where that assumption bends."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Mendel’s Laws: Counting Peas Into Genetics",
    "summary": "How Mendel’s counted crosses overthrew blending inheritance and yielded the two laws of transmission — segregation and independent assortment — plus the probability tools and signature ratios that turn offspring counts into knowledge of hidden genotypes.",
    "estimatedMinutes": 9,
    "content": {
      "mediaType": "text/markdown",
      "text": "Gregor Mendel never saw a gene, a chromosome, or a molecule of DNA. Working in a monastery garden in the 1860s, he beat the mystery of heredity with arithmetic: he counted. What he found were rules so clean that, once rediscovered in 1900, they became the foundation of genetics — the science of how traits travel from parents to offspring.\r\n\r\n## Counting made heredity legible\r\n\r\nThe problem Mendel faced was a wrong theory. Most of his contemporaries believed in blending inheritance: the idea that a parent's traits mix in the child the way tinted liquids mix, so a tall plant and a short one should average out, and the original forms should be gone for good. Mendel saw past this by choosing his material well. Garden peas normally self-fertilize, so breeders can keep **true-breeding** lines — plants that reliably produce offspring identical to themselves for a given trait. Mendel took lines that bred true for a character (say, violet versus white flowers), crossed them by hand (**hybridization**), and then let hybrids self-fertilize to raise a second generation. The **P generation** (parental), **F1 generation** (first filial), and **F2 generation** (second filial) gave him three generations of counts to compare.\r\n\r\n::: {.sidebar .example}\r\nCrossing true-breeding violet-flowered peas with true-breeding white-flowered peas, every F1 plant had violet flowers — the white trait vanished. Letting the F1 self-fertilize, Mendel got 705 violet and 224 white plants in the F2: about 3:1. All seven characters he followed, from seed shape to plant height, gave the same kind of result.\r\n:::\r\n\r\nA **reciprocal cross** — swapping which parent contributes each trait — gave the same outcome every time, so the traits did not care about direction. That detail matters: it rules out explanations that depend on the mother's or father's contribution and pins the pattern onto the material both parents hand over equally.\r\n\r\n## Factors that dominate, never blend\r\n\r\nThe 3:1 ratio demolished blending. If traits blended, the F1 would be intermediate and the F2 would stay intermediate too. Instead the F1 looked entirely like one parent, and the other trait came back whole. Mendel concluded that heredity is carried by discrete **factors** — today's genes — that occur in pairs, one copy from each parent. A gene's different versions are its **alleles**: the violet allele and the white allele are two variants of the flower-color gene.\r\n\r\n::: {.note .definition}\r\n**Allele** — one of the variant forms of a gene. An individual carries two alleles per gene, which may be identical or different; a population may carry many more than two.\r\n:::\r\n\r\nIn a mismatched pair, one allele is **dominant**: its trait appears unchanged in the hybrid. The other is **recessive**: its trait becomes latent, invisible in that generation but transmitted intact, ready to reappear when no dominant copy is present. Dominance explains the two-stage drama of the pea crosses — disappearance in the F1, reappearance in the F2 — without any blending at all.\r\n\r\n## The first law: alleles part company\r\n\r\nWhy does the hidden trait come back at exactly 3:1? Mendel's first transmission law, the **law of segregation**, says the two alleles at a gene separate equally when gametes form. Every gamete — every egg or sperm — carries exactly one allele per gene, and it is equally likely to be either member of the parent's pair. Fertilization then restores the pair by combining two gametes at random. A hybrid (Yy) therefore makes half Y and half y gametes; crossed with itself, the combinations stack up as YY, Yy, yY, yy in a 1:2:1 pattern — and because YY and Yy look alike under dominance, the visible ratio becomes 3:1.\r\n\r\nDecades later, cell biology showed where this law lives: in meiosis I, the first division of meiosis, homologous chromosome pairs separate into different daughter cells. Segregation is a physical event, not just bookkeeping.\r\n\r\n## Chance, laid out on paper\r\n\r\nSegregation makes every cross a probability experiment, and Mendel's ratios are probability statements. The **Punnett square** turns a cross into a grid: one parent's gametes along the top, the other's along the side, every box an equally likely zygote. For probabilities beyond one gene, two rules do the work. The **product rule** says the chance of two independent events happening together is the product of their individual chances — the word to listen for is \"and.\" The **sum rule** says the chance of one of several mutually exclusive outcomes is the sum of their chances — the word is \"or.\" A branching diagram called the **forked-line method** draws the product rule out for several genes at once.\r\n\r\n::: {.note .insight}\r\nA ratio is not a description of one family — it is a probability forecast over many offspring. Large numbers of plants let the underlying odds show through, which is why Mendel grew nearly 30,000 peas: chance deviations average out only when you count enough.\r\n:::\r\n\r\n## The second law: traits sort independently\r\n\r\nWhat about two characters at once? Mendel crossed plants that differed in both seed shape and seed color and followed both traits into the F2. If the two gene pairs traveled together as a unit, only two offspring types would appear. Instead he saw all four combinations in the famous **9:3:3:1 ratio** of the **dihybrid cross** — which is exactly what you get by multiplying two independent 3:1 ratios together, (3/4) × (3/4) = 9/16 for the both-dominant class. The **law of independent assortment** states the rule: alleles of different genes sort into gametes independently of one another. Meiosis underwrites this law too — each chromosome pair lines up at the metaphase plate in random orientation, so how one pair separates does not influence how another does.\r\n\r\n## Reading ratios backward\r\n\r\nThe laws run forward, from parents to predicted offspring. Genetics also runs the logic backward: from offspring counts to hidden genotypes. Because a dominant phenotype can hide a homozygous (YY) or heterozygous (Yy) genotype, Mendel needed a test that forces the hidden allele into view — the **testcross**, a mating to a homozygous recessive partner. If every offspring shows the dominant trait, the tested plant was YY; if dominant and recessive offspring appear in a 1:1 ratio, it was Yy. The ratio is the verdict.\r\n\r\nThere were limits Mendel himself never saw. His seven traits happened to sit on different pea chromosomes or far enough apart that they assorted independently; genes close together on one chromosome betray the second law. And dominance itself is only the simplest relationship alleles can have — some heterozygotes blend in appearance, some express both alleles, and many traits are shaped by several genes at once. The chromosomal basis of inheritance and the richer patterns of gene interaction are where the story goes next."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode (GLM 5.3 Flash)",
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
      "puzzleId": "mendelian-inheritance",
      "puzzleRevision": "fnv1a32:ea6cb774",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:true-breeding": {
          "x": 172.79,
          "y": 481.08,
          "pinned": false
        },
        "term:hybridization": {
          "x": 62.95,
          "y": 550.42,
          "pinned": false
        },
        "term:P generation": {
          "x": 59.8,
          "y": 423.71,
          "pinned": false
        },
        "term:F1 generation": {
          "x": 287.75,
          "y": 541.55,
          "pinned": false
        },
        "term:F2 generation": {
          "x": 177.9,
          "y": 610.87,
          "pinned": false
        },
        "term:monohybrid cross": {
          "x": 287.66,
          "y": 402.21,
          "pinned": false
        },
        "term:reciprocal cross": {
          "x": 157.94,
          "y": 329.33,
          "pinned": false
        },
        "term:gene": {
          "x": 303.33,
          "y": 198.78,
          "pinned": false
        },
        "term:allele": {
          "x": 252.47,
          "y": 259.87,
          "pinned": false
        },
        "term:dominant": {
          "x": 221.45,
          "y": 173.16,
          "pinned": false
        },
        "term:recessive": {
          "x": 300.86,
          "y": 109.87,
          "pinned": false
        },
        "term:law of segregation": {
          "x": 618.17,
          "y": 545.65,
          "pinned": false
        },
        "term:gamete": {
          "x": 564.6,
          "y": 657,
          "pinned": false
        },
        "term:homozygous": {
          "x": 501.49,
          "y": 475.4,
          "pinned": false
        },
        "term:heterozygous": {
          "x": 483.15,
          "y": 591.25,
          "pinned": false
        },
        "term:genotype": {
          "x": 845.95,
          "y": 154.51,
          "pinned": false
        },
        "term:phenotype": {
          "x": 946.48,
          "y": 168.87,
          "pinned": false
        },
        "term:testcross": {
          "x": 880.37,
          "y": 250.05,
          "pinned": false
        },
        "term:Punnett square": {
          "x": 683.9,
          "y": 294.15,
          "pinned": false
        },
        "term:product rule": {
          "x": 690.52,
          "y": 164.41,
          "pinned": false
        },
        "term:sum rule": {
          "x": 781.12,
          "y": 228.53,
          "pinned": false
        },
        "term:forked-line method": {
          "x": 557.53,
          "y": 215.58,
          "pinned": false
        },
        "term:law of independent assortment": {
          "x": 815.28,
          "y": 535.37,
          "pinned": false
        },
        "term:dihybrid cross": {
          "x": 993.9,
          "y": 493.64,
          "pinned": false
        },
        "term:9:3:3:1 ratio": {
          "x": 801.93,
          "y": 355.57,
          "pinned": false
        },
        "term:meiosis": {
          "x": 696.85,
          "y": 645.02,
          "pinned": false
        },
        "term:probability": {
          "x": 625.17,
          "y": 406.48,
          "pinned": false
        },
        "term:phenotypic ratio": {
          "x": 941.16,
          "y": 361.26,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4011.47,
        "score": 4011.473414275375
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-13T15:38:47.414Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "mendelian-inheritance",
      "puzzleRevision": "fnv1a32:ea6cb774",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 729.07,
          "y": 189.17,
          "pinned": false
        },
        "cluster:1": {
          "x": 972.11,
          "y": 346.28,
          "pinned": false
        },
        "cluster:2": {
          "x": 366.96,
          "y": 552.71,
          "pinned": true
        },
        "cluster:3": {
          "x": 127.89,
          "y": 379.72,
          "pinned": false
        },
        "cluster:4": {
          "x": 794.03,
          "y": 555.85,
          "pinned": true
        },
        "cluster:5": {
          "x": 306.96,
          "y": 205.89,
          "pinned": false
        }
      },
      "bridges": {
        "term:meiosis": {
          "x": 435.03,
          "y": 331.56,
          "pinned": false
        },
        "term:probability": {
          "x": 556.11,
          "y": 517.76,
          "pinned": false
        },
        "term:phenotypic ratio": {
          "x": 313.59,
          "y": 388.97,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "true-breeding",
          "hybridization",
          "P generation",
          "F1 generation",
          "F2 generation",
          "monohybrid cross",
          "reciprocal cross"
        ],
        "cluster:1": [
          "gene",
          "allele",
          "dominant",
          "recessive"
        ],
        "cluster:2": [
          "law of segregation",
          "gamete",
          "homozygous",
          "heterozygous"
        ],
        "cluster:3": [
          "genotype",
          "phenotype",
          "testcross"
        ],
        "cluster:4": [
          "Punnett square",
          "product rule",
          "sum rule",
          "forked-line method"
        ],
        "cluster:5": [
          "law of independent assortment",
          "dihybrid cross",
          "9:3:3:1 ratio"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "P generation",
          "F1 generation",
          "true-breeding",
          "reciprocal cross",
          "monohybrid cross",
          "hybridization",
          "F2 generation"
        ],
        "cluster:1": [
          "allele",
          "recessive",
          "dominant",
          "gene"
        ],
        "cluster:2": [
          "homozygous",
          "law of segregation",
          "heterozygous",
          "gamete"
        ],
        "cluster:3": [
          "genotype",
          "phenotype",
          "testcross"
        ],
        "cluster:4": [
          "product rule",
          "forked-line method",
          "Punnett square",
          "sum rule"
        ],
        "cluster:5": [
          "dihybrid cross",
          "law of independent assortment",
          "9:3:3:1 ratio"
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
        "totalLength": 905.9200270484298
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-29T07:52:13.279Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "mendelian-inheritance",
      "puzzleRevision": "fnv1a32:ea6cb774",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:true-breeding": {
          "x": 676.51,
          "y": 37
        },
        "term:hybridization": {
          "x": 845.17,
          "y": 188.44
        },
        "term:P generation": {
          "x": 799.07,
          "y": 60.29
        },
        "term:F1 generation": {
          "x": 586.62,
          "y": 251.83
        },
        "term:F2 generation": {
          "x": 716.93,
          "y": 306.9
        },
        "term:monohybrid cross": {
          "x": 562.18,
          "y": 103.21
        },
        "term:reciprocal cross": {
          "x": 942.05,
          "y": 78.32
        },
        "term:gene": {
          "x": 833.87,
          "y": 378.84
        },
        "term:allele": {
          "x": 1041.1,
          "y": 306.8
        },
        "term:dominant": {
          "x": 1005.02,
          "y": 213.71
        },
        "term:recessive": {
          "x": 958.69,
          "y": 440.55
        },
        "term:law of segregation": {
          "x": 703.51,
          "y": 476.23
        },
        "term:gamete": {
          "x": 701.51,
          "y": 647.79
        },
        "term:homozygous": {
          "x": 913.39,
          "y": 535.63
        },
        "term:heterozygous": {
          "x": 930.08,
          "y": 647.06
        },
        "term:genotype": {
          "x": 376.33,
          "y": 526.16
        },
        "term:phenotype": {
          "x": 511.3,
          "y": 526.65
        },
        "term:testcross": {
          "x": 365.97,
          "y": 375.64
        },
        "term:Punnett square": {
          "x": 230.9,
          "y": 659.26
        },
        "term:product rule": {
          "x": 87.25,
          "y": 659.84
        },
        "term:sum rule": {
          "x": 66.85,
          "y": 444.25
        },
        "term:forked-line method": {
          "x": 195.43,
          "y": 473.25
        },
        "term:law of independent assortment": {
          "x": 392.01,
          "y": 205.27
        },
        "term:dihybrid cross": {
          "x": 327.19,
          "y": 44.8
        },
        "term:9:3:3:1 ratio": {
          "x": 151.86,
          "y": 203.28
        },
        "term:meiosis": {
          "x": 564.57,
          "y": 366.03
        },
        "term:probability": {
          "x": 504.87,
          "y": 638.42
        },
        "term:phenotypic ratio": {
          "x": 276.62,
          "y": 293.89
        },
        "cluster:0": {
          "x": 702.95,
          "y": 161.37
        },
        "cluster:1": {
          "x": 916.22,
          "y": 311.39
        },
        "cluster:2": {
          "x": 765.41,
          "y": 560.02
        },
        "cluster:3": {
          "x": 438.16,
          "y": 447.27
        },
        "cluster:4": {
          "x": 159.8,
          "y": 578.97
        },
        "cluster:5": {
          "x": 307.62,
          "y": 125.69
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-29T07:51:54.167Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-12-29T07:52:19.119Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
