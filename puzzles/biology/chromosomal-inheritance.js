// Generated from content/puzzles/chromosomal-inheritance.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "chromosomal-inheritance",
  "title": "Genes Ride Chromosomes — Linkage, Sex Chromosomes, and Human Pedigrees",
  "category": "biology",
  "subcategories": {
    "biology": "genetics"
  },
  "info": "This board teaches where Mendel’s factors physically live — on chromosomes — and what chromosomes do to inheritance: X-linked patterns, linkage that bends ratios, recombination frequencies that map genes, pedigrees that read human families, and nondisjunction that breaks chromosome number.",
  "clusters": [
    {
      "id": "chromosome-theory",
      "name": "Genes have addresses",
      "color": "teal",
      "fact": "The chromosome theory of inheritance (Sutton and Boveri, 1902) identified chromosomes as Mendel's factors: homologous pairs separate exactly as alleles do, a conclusion Carothers documented in grasshopper meiosis and Morgan's fly genetics made unshakeable.",
      "terms": [
        "chromosome theory of inheritance",
        "locus",
        "wild type"
      ],
      "seeds": [
        "chromosome theory of inheritance",
        "wild type"
      ],
      "termInfo": {
        "chromosome theory of inheritance": "The identification of chromosomes as Mendel’s hereditary factors, proposed by Sutton and Boveri in 1902 from the parallel behavior of chromosomes in meiosis and alleles in crosses.",
        "locus": "A gene’s specific physical position on a chromosome; the plural is loci.",
        "wild type": "The allele or phenotype, written “+”, that predominates in natural populations; everything else is a variant of it."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
            "label": "OpenStax Biology 2e §13.1"
          }
        ]
      }
    },
    {
      "id": "x-linkage",
      "name": "Sex chromosomes and X-linkage",
      "color": "blue",
      "fact": "Genes on the X chromosome show sex-patterned inheritance: hemizygous males express whatever their single X carries, so recessive X-linked traits strike males far more often and pass silently through carrier mothers.",
      "terms": [
        "sex chromosome",
        "X-linked trait",
        "hemizygous"
      ],
      "seeds": [
        "sex chromosome",
        "X-linked trait"
      ],
      "termInfo": {
        "sex chromosome": "A chromosome of the pair that determines biological sex (X and Y in mammals); all the rest are autosomes.",
        "X-linked trait": "A trait whose gene lies on the X chromosome and follows a sex-patterned inheritance route — red-green color blindness and hemophilia are the classics.",
        "hemizygous": "Having only one allele at a locus because the other chromosome of the pair lacks it — XY males carry just one X-linked allele each."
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
      "id": "linkage",
      "name": "Linkage defies assortment",
      "color": "amber",
      "fact": "Genes sitting near each other on the same chromosome are linked: their alleles travel together in the parental combinations and bend dihybrid ratios away from 9:3:3:1 — the exception that located Mendel's factors on physical chromosomes.",
      "terms": [
        "linked genes",
        "linkage group",
        "parental type"
      ],
      "seeds": [
        "linked genes",
        "parental type"
      ],
      "termInfo": {
        "linked genes": "Genes on the same chromosome, close enough that their alleles usually travel together instead of assorting independently.",
        "linkage group": "All the genes on one chromosome, inherited more or less as a unit — the physical reason a species can have more traits than chromosome pairs.",
        "parental type": "An offspring combination matching a parent’s original allele pairing — what linked genes produce most of the time."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
            "label": "OpenStax Biology 2e §13.1"
          }
        ]
      }
    },
    {
      "id": "recombination-mapping",
      "name": "From frequency to map",
      "color": "magenta",
      "fact": "The recombinant offspring that do appear do so in proportion to how far apart two genes sit: recombination frequency, read in centimorgans, is what let Sturtevant lay out the first linear genetic map in 1913.",
      "terms": [
        "recombination frequency",
        "genetic map",
        "centimorgan"
      ],
      "seeds": [
        "recombination frequency",
        "genetic map"
      ],
      "termInfo": {
        "recombination frequency": "The percentage of recombinant offspring in a cross; it measures how often crossing over separates two genes and grows with the distance between them.",
        "genetic map": "A linear diagram of gene order and relative distances along a chromosome, built from recombination frequencies (Sturtevant, 1913).",
        "centimorgan": "The map unit equal to a 1% recombination frequency between two loci."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
            "label": "OpenStax Biology 2e §13.1"
          }
        ]
      }
    },
    {
      "id": "human-pedigrees",
      "name": "Pedigrees: the human testcross",
      "color": "olive",
      "fact": "Controlled crosses are impossible in humans, so pedigree analysis reads family trees instead — marking affected individuals and unexpressed carriers, and asking whether a trait tracks one of the 22 autosome pairs or the X chromosome.",
      "terms": [
        "pedigree",
        "carrier",
        "autosome"
      ],
      "seeds": [
        "pedigree",
        "carrier"
      ],
      "termInfo": {
        "pedigree": "A family-tree chart tracking a trait across generations with standard symbols — the human substitute for a controlled testcross.",
        "carrier": "A heterozygote who harbors a recessive allele without showing the trait and can pass it to children.",
        "autosome": "One of the 22 chromosome pairs that do not determine sex; traits on them are called autosomal."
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
      "id": "chromosome-number",
      "name": "When number goes wrong",
      "color": "brown",
      "fact": "Nondisjunction — homologs or sister chromatids failing to separate — makes aneuploid gametes; most resulting monosomies and trisomies are lethal, and Down syndrome (trisomy 21) is the survivor you meet by name. A karyotype is how the error is seen.",
      "terms": [
        "nondisjunction",
        "karyotype",
        "aneuploidy",
        "trisomy"
      ],
      "seeds": [
        "nondisjunction",
        "karyotype"
      ],
      "termInfo": {
        "nondisjunction": "The failure of homologous chromosomes or sister chromatids to separate during meiosis, producing gametes with an extra or missing chromosome.",
        "karyotype": "A viewed and arranged picture of an individual’s chromosome number and appearance — the diagnostic for chromosome-number errors.",
        "aneuploidy": "Having an abnormal chromosome number, such as n−1 or n+1, after a nondisjunction event.",
        "trisomy": "An aneuploidy with three copies of one chromosome; trisomy 21 (Down syndrome) is among the few that survive to birth."
      },
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/13-2-chromosomal-basis-of-inherited-disorders",
            "label": "OpenStax Biology 2e §13.2"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "crossing-over",
      "term": "crossing over",
      "clusters": [
        2,
        3
      ],
      "fact": "Crossing over is why linkage is leaky: exchange between two loci is rarer the closer they sit, so the percentage of recombinant offspring literally measures the crossing over between them.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
            "label": "OpenStax Biology 2e §13.1"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "linked genes",
        "recombination frequency"
      ],
      "direction": {
        "kind": "outward"
      }
    },
    {
      "id": "x-chromosome",
      "term": "X chromosome",
      "clusters": [
        0,
        1
      ],
      "fact": "The X chromosome was the theory's proof: Morgan's white-eyed fly trait segregated in exact correspondence with the X chromosome's behavior, matching one Mendelian factor to one physical chromosome.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage",
            "label": "OpenStax Biology 2e §13.1"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "chromosome theory of inheritance",
        "X-linked trait"
      ]
    }
  ],
  "lenses": [
    {
      "id": "claim-and-reference",
      "prompt": "Which two terms name the theory that Mendel’s factors are chromosomes, and the allele geneticists write as “+”?",
      "explanation": "The chromosome theory of inheritance is the claim that genes ride chromosomes; wild type is the predominant natural allele against which variants are named. Locus is a gene’s address on the chromosome — the where, not the claim or the reference allele.",
      "label": "The claim and its reference",
      "targets": [
        "chromosome theory of inheritance",
        "wild type"
      ]
    },
    {
      "id": "x-route",
      "prompt": "Which two terms explain how a recessive X-linked trait travels from an affected man through unaffected daughters to half of their sons?",
      "explanation": "Each daughter gets her father’s only X, becoming a carrier who shows no trait; each son is hemizygous — his single X comes only from his mother — so a carrier mother passes the trait to half her sons. Sex chromosome names the pair, and X-linked trait names the trait class, but neither names these two mechanism roles.",
      "label": "The X-shaped route",
      "targets": [
        "carrier",
        "hemizygous"
      ]
    },
    {
      "id": "parental-and-measure",
      "prompt": "A testcross of two linked heterozygotes yields mostly two offspring classes — which two terms name those classes and the percentage that measures how often crossing over broke them up?",
      "explanation": "The abundant classes are the parental types; the percentage of the recombinant remainder is the recombination frequency, which grows with the distance between the genes. Linked genes names the setup, centimorgan is the unit the percentage is read in, and crossing over is the breaker the prompt already names.",
      "label": "Mostly parental, measurably not",
      "targets": [
        "parental type",
        "recombination frequency"
      ]
    },
    {
      "id": "reading-the-tree",
      "prompt": "Unaffected parents have an affected daughter: which two terms complete the reading — both parents must be ______ of the allele, and the allele sits on an ______?",
      "explanation": "Unaffected parents with an affected child are carriers (heterozygotes with a hidden recessive); an affected daughter from unaffected parents points to an autosome rather than the X chromosome, where an affected daughter must get an affected father. Pedigree names the chart itself, not this reading.",
      "label": "Reading the family tree",
      "targets": [
        "carrier",
        "autosome"
      ]
    },
    {
      "id": "accident-and-picture",
      "prompt": "Which two terms name the meiotic accident that changes chromosome number and the diagnostic picture that reveals it?",
      "explanation": "Nondisjunction is the failed separation that makes aneuploid gametes; a karyotype is the arranged chromosome picture where the extra or missing chromosome is seen. Aneuploidy and trisomy are consequences the accident produces, not the accident or the picture.",
      "label": "The accident and the picture",
      "targets": [
        "nondisjunction",
        "karyotype"
      ]
    },
    {
      "id": "two-spanning-ideas",
      "prompt": "Which two of this board’s spanning concepts answer these: Morgan’s proof that a Mendelian factor is one physical chromosome, and the exchange whose frequency between loci measures their distance?",
      "explanation": "The X chromosome was the theory’s proof — Morgan’s fly trait segregated in exact correspondence with it; crossing over’s frequency between two loci is the ruler that built genetic maps. Locus and centimorgan are single-cluster terms, not spanning concepts.",
      "label": "Two spanning ideas",
      "targets": [
        "X chromosome",
        "crossing over"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "mendelian-inheritance",
        "reason": "This board’s linked genes bend the 9:3:3:1 signature; that board teaches the segregation and independent assortment logic that linkage only bends."
      },
      {
        "id": "cell-division-and-inheritance",
        "reason": "The crossing over bridge names an exchange that board teaches at the chromosome level — synapsis, chiasmata, and the division mechanics whose recombinant output this board measures."
      },
      {
        "id": "epigenomics",
        "reason": "Female carriers of X-linked alleles often show mild signs because of X-inactivation; that board owns the chromatin-level regulation this board deliberately leaves out."
      },
      {
        "id": "beyond-simple-dominance",
        "reason": "That board explains what the alleles at a wild-type locus can do to one another — dominance hierarchies, lethality, epistasis, and the complex traits many genes build."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Genes Ride Chromosomes: From Fly Room to Family Tree",
    "summary": "How the chromosome theory put Mendel’s factors on physical chromosomes — X-linkage and hemizygous males, linked genes that bend the second law, recombination frequencies that became genetic maps, pedigrees as the human testcross, and nondisjunction’s chromosome-number disorders.",
    "estimatedMinutes": 9,
    "content": {
      "mediaType": "text/markdown",
      "text": "By 1900, Mendel's laws were back — rediscovered by three botanists at once — but they were laws about something unnamed. Paired \"factors\" that segregate and assort described what inheritance did, not what carried it. Within two years, biology answered: the factors are chromosomes. This board follows that discovery and its consequences — from sex-linked traits through genetic maps to human pedigrees and chromosome-number disorders.\r\n\r\n## Finding the factors' address\r\n\r\nThe chromosome theory of inheritance — proposed independently in 1902 by Theodor Boveri and Walter Sutton — identified chromosomes as Mendel's hereditary factors. The reasoning was a parallelism: chromosomes come in pairs, one from each parent, exactly like Mendel's factors; homologous chromosomes separate during meiosis exactly as alleles segregate; and each chromosome pair orients independently, just as genes assort independently. Eleanor Carothers gave the first direct physical evidence in grasshoppers, documenting chromosome pairs segregating independently of one another in meiosis. Thomas Hunt Morgan's laboratory then turned the theory into a working research program with a tiny fly, *Drosophila melanogaster*, in which a single clear trait — the white-eyed male of 1910 — could be tracked generation after generation.\r\n\r\n::: {.sidebar .example}\r\nMorgan crossed a white-eyed male fly with red-eyed females: all the F1 offspring had red eyes, but in the F2 the white eyes reappeared only in males, half of them. The trait's inheritance tracked a chromosome — the X — rather than behaving like a plain Mendelian factor. One Mendelian character, one physical chromosome: the theory had its proof.\r\n:::\r\n\r\n## Why sex matters on the X\r\n\r\nThe white-eyed fly was no ordinary recessive: its gene sat on the X chromosome, one of the sex chromosomes. In mammals, sex is decided by one chromosome pair — XX females, XY males — while the other 22 pairs are autosomes. Because a male's single X carries just one allele at each locus, males are hemizygous for X-linked genes: whatever that X says shows, dominant or not. That asymmetry writes the whole inheritance pattern of a recessive X-linked trait like red-green color blindness or hemophilia. An affected father passes his X to all his daughters and none of his sons; the daughters are carriers — heterozygotes who show no trait but pass the allele on — and each carrier son-receiving mother hands the trait to half her boys. Reciprocal crosses give different results, the signature no ordinary autosomal recessive can imitate.\r\n\r\n::: {.note .definition}\r\n**Carrier** — a heterozygote who harbors a recessive allele without showing it. On a pedigree, carriers are how a trait skips a generation yet never truly disappears.\r\n:::\r\n\r\n## Linkage, and the leak in it\r\n\r\nIf genes ride chromosomes, the second law must have limits: genes on the same chromosome should travel together, defying independent assortment. They do — Morgan's 1912 crosses with body color and wing shape in flies gave far more parental combinations than 9:3:3:1 predicts. Genes close together on one chromosome are linked genes, and all the genes on a single chromosome form its linkage group — which is why a species can carry more traits than it has chromosome pairs. Mostly the offspring match a parent's pairing, the parental types.\r\n\r\nBut linkage leaks. Crossing over — the exchange of chromosome segments between homologs, whose cellular mechanics happen in meiosis — recombines linked genes occasionally, and the closer two genes sit, the rarer the exchange between them. That leak turned out to be a ruler. The percentage of recombinant offspring — the recombination frequency — grows with the distance between loci. Morgan's undergraduate Alfred Sturtevant saw what the numbers meant: measured in centimorgans (1% recombination apiece), they could be laid end to end into the first linear genetic map in 1913. Offspring percentages had become positions on a line — an invisible chromosome made visible by counting children.\r\n\r\n::: {.note .insight}\r\nA genetic map is ratios turned into geography: nothing is photographed and no gene is seen, yet recombination percentages alone reveal gene order and spacing along a chromosome. Counting offspring literally drew the first maps of an invisible world.\r\n:::\r\n\r\n## Reading humans without controlled crosses\r\n\r\nMendel could dictate his crosses; geneticists studying humans cannot. The substitute is the pedigree — a family-tree chart tracking who has a trait across generations. From a pedigree one reads who is affected, who must be a carrier, and whether the trait tracks an autosome or the X chromosome. Two quick examples of the logic: unaffected parents with an affected child mean a recessive allele both parents silently carry; an affected daughter with an unaffected father rules out simple X-linkage, because an affected girl must receive an affected father's X.\r\n\r\n## When the number goes wrong\r\n\r\nChromosomes do not always separate cleanly. Nondisjunction — a homologous pair or sister chromatids failing to separate in meiosis — produces gametes with an extra or a missing chromosome. Fertilization then builds an aneuploid embryo: n+1 or n−1. The consequences are harshly graded. Autosomal monosomies die before birth; most trisomies do too, but a few survive — above all trisomy 21, Down syndrome, whose incidence rises with maternal age. Nondisjunction in meiosis II leaves half the gametes normal; in meiosis I it spoils all of them. None of this is invisible to diagnosis: a karyotype, an arranged picture of one person's chromosomes, shows the extra or missing chromosome directly — number and appearance, read at a glance.\r\n\r\nFrom Mendel's abstract factors to mapped loci, from fly eyes to family trees to trisomies seen on a slide: inheritance had acquired a physical address — and with it, the tools to find any gene's place and diagnose its accidents."
    },
    "article": {
      "url": "https://essay.majerus.us/the-fly-room-how-inheritance-got-an-address/",
      "title": "The Fly Room: How Inheritance Got an Address",
      "summary": "In 1900 biology had three laws of heredity and no idea what obeyed them. Within thirty years, grain beetles and a bottle of fruit flies put Mendel's factors onto chromosomes, drew the first maps of an invisible world from offspring percentages, and turned family albums and a viewed picture of chrom…",
      "estimatedMinutes": 7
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
      "puzzleId": "chromosomal-inheritance",
      "puzzleRevision": "fnv1a32:d7ca1bac",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:chromosome theory of inheritance": {
          "x": 835.65,
          "y": 493.56,
          "pinned": false
        },
        "term:locus": {
          "x": 958.94,
          "y": 384.57,
          "pinned": false
        },
        "term:wild type": {
          "x": 1009.65,
          "y": 461.32,
          "pinned": false
        },
        "term:sex chromosome": {
          "x": 448.53,
          "y": 473.98,
          "pinned": false
        },
        "term:X-linked trait": {
          "x": 531.84,
          "y": 581.72,
          "pinned": false
        },
        "term:hemizygous": {
          "x": 408.6,
          "y": 590.96,
          "pinned": false
        },
        "term:linked genes": {
          "x": 420.58,
          "y": 186.64,
          "pinned": false
        },
        "term:linkage group": {
          "x": 509.76,
          "y": 96.57,
          "pinned": false
        },
        "term:parental type": {
          "x": 542.19,
          "y": 222.35,
          "pinned": false
        },
        "term:recombination frequency": {
          "x": 232.35,
          "y": 121.57,
          "pinned": false
        },
        "term:genetic map": {
          "x": 132.47,
          "y": 240.22,
          "pinned": false
        },
        "term:centimorgan": {
          "x": 244.1,
          "y": 276.22,
          "pinned": false
        },
        "term:pedigree": {
          "x": 255.19,
          "y": 383.5,
          "pinned": false
        },
        "term:carrier": {
          "x": 160.1,
          "y": 388.94,
          "pinned": false
        },
        "term:autosome": {
          "x": 209.25,
          "y": 470.52,
          "pinned": false
        },
        "term:nondisjunction": {
          "x": 779.75,
          "y": 308.94,
          "pinned": false
        },
        "term:karyotype": {
          "x": 874.41,
          "y": 234.44,
          "pinned": false
        },
        "term:aneuploidy": {
          "x": 778.39,
          "y": 185.35,
          "pinned": false
        },
        "term:trisomy": {
          "x": 891.68,
          "y": 331.31,
          "pinned": false
        },
        "term:crossing over": {
          "x": 383.66,
          "y": 65.39,
          "pinned": false
        },
        "term:X chromosome": {
          "x": 657.87,
          "y": 550.25,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3132.2,
        "score": 3132.199081571553
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-13T15:59:29.230Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "chromosomal-inheritance",
      "puzzleRevision": "fnv1a32:d7ca1bac",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 341.11,
          "y": 184.87,
          "pinned": false
        },
        "cluster:1": {
          "x": 718.89,
          "y": 184.87,
          "pinned": false
        },
        "cluster:2": {
          "x": 341.11,
          "y": 511.13,
          "pinned": false
        },
        "cluster:3": {
          "x": 718.89,
          "y": 511.13,
          "pinned": false
        },
        "cluster:4": {
          "x": 152.22,
          "y": 348,
          "pinned": false
        },
        "cluster:5": {
          "x": 907.78,
          "y": 348,
          "pinned": false
        }
      },
      "bridges": {
        "term:crossing over": {
          "x": 530,
          "y": 511.13,
          "pinned": false
        },
        "term:X chromosome": {
          "x": 549.8,
          "y": 165.08,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "chromosome theory of inheritance",
          "locus",
          "wild type"
        ],
        "cluster:1": [
          "sex chromosome",
          "X-linked trait",
          "hemizygous"
        ],
        "cluster:2": [
          "linked genes",
          "linkage group",
          "parental type"
        ],
        "cluster:3": [
          "recombination frequency",
          "genetic map",
          "centimorgan"
        ],
        "cluster:4": [
          "pedigree",
          "carrier",
          "autosome"
        ],
        "cluster:5": [
          "nondisjunction",
          "karyotype",
          "aneuploidy",
          "trisomy"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "wild type",
          "chromosome theory of inheritance",
          "locus"
        ],
        "cluster:1": [
          "hemizygous",
          "X-linked trait",
          "sex chromosome"
        ],
        "cluster:2": [
          "linkage group",
          "linked genes",
          "parental type"
        ],
        "cluster:3": [
          "centimorgan",
          "recombination frequency",
          "genetic map"
        ],
        "cluster:4": [
          "carrier",
          "pedigree",
          "autosome"
        ],
        "cluster:5": [
          "karyotype",
          "nondisjunction",
          "aneuploidy",
          "trisomy"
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
        "totalLength": 446.4291288363498
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:49:05.681Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "chromosomal-inheritance",
      "puzzleRevision": "fnv1a32:d7ca1bac",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:chromosome theory of inheritance": {
          "x": 493.97,
          "y": 61.25
        },
        "term:locus": {
          "x": 556.33,
          "y": 210.29
        },
        "term:wild type": {
          "x": 311.06,
          "y": 84.23
        },
        "term:sex chromosome": {
          "x": 959.59,
          "y": 194.56
        },
        "term:X-linked trait": {
          "x": 814.36,
          "y": 297.71
        },
        "term:hemizygous": {
          "x": 859.48,
          "y": 22
        },
        "term:linked genes": {
          "x": 820.04,
          "y": 553.75
        },
        "term:linkage group": {
          "x": 980.83,
          "y": 488.27
        },
        "term:parental type": {
          "x": 955.69,
          "y": 355.03
        },
        "term:recombination frequency": {
          "x": 521.44,
          "y": 509.72
        },
        "term:genetic map": {
          "x": 710.63,
          "y": 644.98
        },
        "term:centimorgan": {
          "x": 466.48,
          "y": 651.52
        },
        "term:pedigree": {
          "x": 165.09,
          "y": 627.6
        },
        "term:carrier": {
          "x": 294.62,
          "y": 642.97
        },
        "term:autosome": {
          "x": 442.55,
          "y": 419.77
        },
        "term:nondisjunction": {
          "x": 85.68,
          "y": 240.58
        },
        "term:karyotype": {
          "x": 175.73,
          "y": 124.68
        },
        "term:aneuploidy": {
          "x": 139.73,
          "y": 360.41
        },
        "term:trisomy": {
          "x": 300.48,
          "y": 359.75
        },
        "term:crossing over": {
          "x": 645.26,
          "y": 415.81
        },
        "term:X chromosome": {
          "x": 700.73,
          "y": 199.65
        },
        "cluster:0": {
          "x": 494.18,
          "y": 294.85
        },
        "cluster:1": {
          "x": 786.32,
          "y": 116.48
        },
        "cluster:2": {
          "x": 848.35,
          "y": 426.91
        },
        "cluster:3": {
          "x": 545.38,
          "y": 585.51
        },
        "cluster:4": {
          "x": 286.09,
          "y": 499.66
        },
        "cluster:5": {
          "x": 265.6,
          "y": 238.01
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:48:56.072Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "auto",
    "savedAt": "2026-12-13T15:59:29.194Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
