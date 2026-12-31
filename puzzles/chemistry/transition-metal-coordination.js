// Generated from content/puzzles/transition-metal-coordination.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "transition-metal-coordination",
  "title": "The Metal and Its Retinue — Transition Metals and Coordination Compounds",
  "category": "chemistry",
  "subcategories": {
    "chemistry": "inorganic-chemistry"
  },
  "info": "This board teaches what transition metals are and the structure they build: the anatomy of coordination compounds, how ligand denticity grips the metal, the shapes that coordination numbers impose, and the isomer families that turn one formula into several different compounds.",
  "clusters": [
    {
      "id": "d-block-cast",
      "name": "The d-block cast",
      "color": "teal",
      "fact": "A transition metal is an element that has (or readily forms) partially filled d orbitals — groups 3–11, arrayed in three rows: the first series scandium through copper, the second yttrium through silver, the third lanthanum plus hafnium through gold — while the f-block lanthanide and actinide series ride below the main table as inner transition elements.",
      "terms": [
        "transition metal",
        "first transition series",
        "lanthanide series",
        "actinide series"
      ],
      "seeds": [
        "transition metal",
        "lanthanide series"
      ],
      "termInfo": {
        "actinide series": "Actinium and the second row of the f-block, atomic numbers 89–103 (thorium through lawrencium) — the actinoid series, inner transition elements whose f orbitals fill across the row.",
        "first transition series": "The first row of the d-block, scandium through copper (atomic numbers 21–29) — iron, cobalt, and nickel among them; for scandium through manganese the highest oxidation state corresponds to losing all the s and d valence electrons.",
        "lanthanide series": "Lanthanum and the first row of the f-block, atomic numbers 57–71 — the lanthanoide series. These 'rare earth' elements occur together in mixed low-concentration ores: europium lights display screens, neodymium drives hard-disk magnets.",
        "transition metal": "One of the elements in groups 3–11 that has (or readily forms) partially filled d orbitals. Ions with partially filled d subshells usually form colorful complex ions; with empty (d0) or filled (d10) subshells, complexes are usually colorless."
      },
      "info": {
        "text": "Which elements are transition metals and how the block divides into series.",
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-atoms-first-2e/pages/19-1-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds",
            "label": "OpenStax §19.1"
          }
        ]
      }
    },
    {
      "id": "complex-anatomy",
      "name": "The complex and its parts",
      "color": "blue",
      "fact": "A coordination compound is built around a central metal atom or ion — acting as a Lewis acid — to which ligands attach through donor atoms; the metal plus its attached ligands form the coordination sphere, written inside square brackets and balanced by counter ions outside.",
      "terms": [
        "coordination compound",
        "central metal",
        "ligand",
        "donor atom",
        "coordination sphere"
      ],
      "seeds": [
        "ligand",
        "coordination compound"
      ],
      "termInfo": {
        "central metal": "The ion or atom to which one or more ligands is attached through coordinate covalent bonds — typically a transition-metal cation whose empty orbitals accept the donated pairs.",
        "coordination compound": "A stable compound in which the central metal atom or ion accepts one or more pairs of electrons — a Lewis acid-base adduct writ large. Hemoglobin, chlorophyll, vitamin B-12, and the catalyst that makes polyethylene are all coordination compounds.",
        "coordination sphere": "The central metal plus its attached ligands, enclosed in square brackets; ions outside the brackets are counter ions, and swapping one of those with a sphere member creates ionization isomers.",
        "donor atom": "The atom within a ligand that owns the lone pair forming the coordinate covalent bond — the nitrogen in ammonia, the oxygen in water.",
        "ligand": "An ion or neutral molecule attached to the central metal, each bearing lone pairs to donate: ammonia, chloride, water, cyanide, carbon monoxide."
      },
      "info": {
        "text": "The parts of every coordination compound, from the Lewis-acid center to the bracketed sphere.",
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-atoms-first-2e/pages/19-2-coordination-chemistry-of-transition-metals",
            "label": "OpenStax §19.2"
          }
        ]
      }
    },
    {
      "id": "denticity-chelation",
      "name": "Denticity — how a ligand grips",
      "color": "amber",
      "fact": "Ligands are classified by how many donor atoms they bring: monodentate ligands bind once (ammonia, chloride), bidentate ligands bind twice — ethylenediamine's two nitrogen lone pairs are the classic pair — and polydentate ligands grip with many teeth at once, like EDTA's six.",
      "terms": [
        "monodentate ligand",
        "bidentate ligand",
        "polydentate ligand",
        "ethylenediamine"
      ],
      "seeds": [
        "monodentate ligand",
        "polydentate ligand"
      ],
      "termInfo": {
        "bidentate ligand": "A ligand coordinating through two donor atoms: ethylenediamine's two nitrogens, oxalate's two oxygens, glycine's N and O. Two teeth close the first chelate ring around the metal.",
        "ethylenediamine": "H2NCH2CH2NH2, abbreviated 'en' — the bidentate workhorse; three of them wrap cobalt(III) into the nonsuperimposable mirror images of [Co(en)3]3+.",
        "monodentate ligand": "A ligand that attaches through just one coordinate covalent bond — one tooth: NH3, Cl-, H2O, CN-.",
        "polydentate ligand": "A ligand attached through two or more donor atoms, named with prefixes for the count (hexadentate = six). EDTA's six teeth bind so tightly it softens water by tying up Ca2+ and Mg2+, and clears metals from blood in chelation therapy."
      },
      "info": {
        "text": "Ligands sorted by tooth count, from one bond to EDTA's six.",
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-atoms-first-2e/pages/19-2-coordination-chemistry-of-transition-metals",
            "label": "OpenStax §19.2"
          }
        ]
      }
    },
    {
      "id": "geometries",
      "name": "The shapes complexes take",
      "color": "magenta",
      "fact": "The most common complex structures are octahedral (six donors at 90°), the two four-coordinate shapes — tetrahedral for d⁰ and d¹⁰ metals, square planar for d⁸ metals like platinum(II) — and linear for two-coordinate complexes like [Ag(NH₃)₂]⁺.",
      "terms": [
        "linear complex",
        "tetrahedral complex",
        "square planar complex",
        "octahedral complex"
      ],
      "seeds": [
        "tetrahedral complex",
        "octahedral complex"
      ],
      "termInfo": {
        "linear complex": "Two donor atoms 180° apart — the coordination-number-two shape, as in diamminesilver(I), [Ag(NH3)2]+, and dicyanoaurate(I), [Au(CN)2]-.",
        "octahedral complex": "Six donors at 90° bond angles — the workhorse geometry ([CoCl6]3-, [Co(en)3]3+, [Ti(H2O)6]3+); its d-orbital splitting is what the crystal-field board explains.",
        "square planar complex": "The other four-coordinate shape, favored by d8 metals: platinum(II)'s [Pt(NH3)2Cl2], copper phthalocyanine blue, and the cis/trans isomer pairs that live in a flat plane.",
        "tetrahedral complex": "The four-coordinate shape for d0 and d10 metals and low oxidation states: [Zn(CN)4]2- in K2[Zn(CN)4] and nickel tetracarbonyl, Ni(CO)4."
      },
      "info": {
        "text": "The four shapes most complexes adopt and what decides between them.",
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-atoms-first-2e/pages/19-2-coordination-chemistry-of-transition-metals",
            "label": "OpenStax §19.2"
          }
        ]
      }
    },
    {
      "id": "isomerism",
      "name": "Same formula, different arrangement",
      "color": "olive",
      "fact": "Complexes with the same formula can still be different compounds: geometric isomers (cis on the same side, trans on opposite sides), optical isomers that are nonsuperimposable mirror images, linkage isomers where an ambidentate ligand binds through either of two atoms (CN⁻ versus NC⁻), and ionization isomers that swap an anionic ligand with the counter ion outside the sphere.",
      "terms": [
        "geometric isomer",
        "cis configuration",
        "trans configuration",
        "optical isomer",
        "linkage isomer",
        "ionization isomer"
      ],
      "seeds": [
        "optical isomer",
        "geometric isomer"
      ],
      "termInfo": {
        "cis configuration": "Similar groups on the same side of the reference plane — the arrangement of cis-[Pt(NH3)2Cl2], the platinum complex whose cell-division-inhibiting power was found at Michigan State in 1965: cisplatin.",
        "geometric isomer": "Isomers differing in how atoms are oriented in space relative to each other around the metal — same bonds, different geometry, measurably different properties (cis- and trans-[Co(H2O)4Cl2]+ are visibly different compounds).",
        "ionization isomer": "Isomers exchanging an anionic ligand inside the sphere with the counter ion outside it, so the compounds release different ions in solution (also called coordination isomers).",
        "linkage isomer": "A compound whose ambidentate ligand can bind through either of two different atoms — nitro through N or O, cyanide through C or N; same ligand, two attachments, two compounds.",
        "optical isomer": "A molecule that is a nonsuperimposable mirror image (enantiomer) — [M(en)3]n+ has one; identical properties except toward other optical isomers.",
        "trans configuration": "Similar groups directly across from each other — the trans isomer of [Pt(NH3)2Cl2] places each ligand opposite an identical neighbor."
      },
      "info": {
        "text": "Same formula, different compound — the four isomer families of coordination chemistry.",
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-atoms-first-2e/pages/19-2-coordination-chemistry-of-transition-metals",
            "label": "OpenStax §19.2"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "coordination-number-bridge",
      "term": "coordination number",
      "clusters": [
        1,
        3
      ],
      "fact": "Count the coordinate covalent bonds to the central metal and the shape largely follows: two gives linear, four gives tetrahedral or square planar, six gives octahedral — and unlike main-group shapes, nonbonding d electrons do not move the ligands.",
      "info": {
        "text": "Coordination number counts coordinate covalent bonds to the central metal — the number the geometry table is organized by.",
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-atoms-first-2e/pages/19-2-coordination-chemistry-of-transition-metals",
            "label": "OpenStax §19.2"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "central metal",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "oxidation-state-bridge",
      "term": "oxidation state",
      "clusters": [
        0,
        1
      ],
      "fact": "The Roman numeral in a complex's name is the metal's oxidation state — and it is the d block's wide variable range (manganese running from +2 to +7, scandium through manganese topping out at the group number by losing all s and d electrons) that makes those numerals necessary in every name.",
      "info": "Determining the metal's oxidation state from the total charge and ligand charges — the step every naming exercise starts with (Example 19.4).",
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "central metal"
      ]
    },
    {
      "id": "chelate-ring-bridge",
      "term": "chelate ring",
      "clusters": [
        2,
        4
      ],
      "fact": "A polydentate ligand closes a ring around its metal, and those rings are what make [Co(en)₃]³⁺ and the cis isomer of [Co(en)₂Cl₂]⁺ nonsuperimposable on their mirror images — chelation is optical isomerism's engine in coordination chemistry.",
      "info": "A chelate ring forms when both ends of a polydentate ligand attach to the same metal; five- and six-membered rings are the stable sizes, and every en ring in [Co(en)3]3+ is one of them.",
      "relationKind": "dynamic",
      "idealTerms": [
        "polydentate ligand",
        "optical isomer"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 4
      }
    },
    {
      "id": "lone-pair-bridge",
      "term": "lone pair",
      "clusters": [
        1,
        2
      ],
      "fact": "Every ligand binds through a donor atom's lone pair donated to the metal's empty orbitals — a Lewis acid–base adduct; denticity simply counts how many such pairs one ligand can offer.",
      "info": "The coordinate covalent bond: one atom supplies both electrons. A ligand's tooth count is just a count of available lone pairs on its donor atoms.",
      "relationKind": "foundation",
      "idealTerms": [
        "donor atom",
        null
      ]
    }
  ],
  "lenses": [
    {
      "id": "inside-the-brackets",
      "prompt": "In [Co(NH3)6]Cl3, which terms name the two components the bracketed sphere is defined as comprising?",
      "explanation": "The coordination sphere is defined as the central metal plus its attached ligands, so those are the two components named inside the brackets. The coordination compound and coordination sphere name the whole assembly, and a donor atom is a part of a ligand, not one of the sphere's defining components.",
      "targets": [
        "central metal",
        "ligand"
      ]
    },
    {
      "id": "six-teeth-and-two",
      "prompt": "EDTA binds one metal ion with six donor atoms from a single molecule. What class of ligand is that — and which two-toothed ligand, the one chemists abbreviate 'en', trips cobalt(III) into optical isomers?",
      "explanation": "EDTA is the textbook's hexadentate example — six donor atoms, one molecule — so the class is polydentate ligand. The ligand chemists abbreviate 'en', whose two nitrogen lone pairs grip cobalt(III), is ethylenediamine. Monodentate is the opposite grip; bidentate names the class ethylenediamine belongs to, not the specific ligand.",
      "targets": [
        "polydentate ligand",
        "ethylenediamine"
      ]
    },
    {
      "id": "four-coordinates-two-shapes",
      "prompt": "A complex has coordination number 4. Which two shapes could it take — and which of the two is the flat plane that d8 metals like platinum(II) favor?",
      "explanation": "Coordination number four admits two geometries: tetrahedral, the choice of d0 and d10 metals and low oxidation states, and square planar, the d8 metals' flat choice — platinum(II) above all. Linear belongs to coordination number two and octahedral to six.",
      "targets": [
        "tetrahedral complex",
        "square planar complex"
      ]
    },
    {
      "id": "rewiring-not-rearranging",
      "prompt": "Which two isomer families change which atoms actually bond to the metal — rather than merely where the same bonds sit in space?",
      "explanation": "Linkage and ionization isomers differ in connectivity: which atom of an ambidentate ligand binds, or which ion sits inside the sphere versus outside as the counter ion. Geometric and optical isomers keep every bond intact and differ only in spatial arrangement.",
      "targets": [
        "linkage isomer",
        "ionization isomer"
      ]
    },
    {
      "id": "same-side-or-opposite",
      "prompt": "Cisplatin's name comes from its arrangement. Which pair of terms describes the two ways its chlorides can sit in the square plane — and which single family do both belong to?",
      "explanation": "The two chlorides of [Pt(NH3)2Cl2] can sit on the same side (cis — the anticancer drug cisplatin) or diagonally across (trans); both positions are species of geometric isomerism, the family of spatial arrangements around the metal. Linkage and ionization isomers change bonds, not positions.",
      "targets": [
        "cis configuration",
        "trans configuration",
        "geometric isomer"
      ]
    },
    {
      "id": "one-count-twice",
      "prompt": "One quantity appears twice in every complex's story: as the count of bonds to the central metal that fixes its possible shapes, and — as the Roman numeral in the name — reporting what the metal's charge is. What is that count?",
      "explanation": "Coordination number is the hinge: count the coordinate covalent bonds to the central metal and you know which geometries are possible, and the same metal count underlies the oxidation state reported in the name. No other term names that count.",
      "targets": [
        "coordination number"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "periodicity-main-group-elements",
        "reason": "Supplies this board's stage: the d block sits between the main-group provinces, and the periodic trends that board maps behave differently inside the d block."
      },
      {
        "id": "crystal-field-color-magnetism",
        "reason": "Takes the complexes this board assembles and explains their color and magnetism through d-orbital splitting — the electronic sequel."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The metal and its retinue: how coordination chemistry works",
    "summary": "What partially filled d orbitals buy a metal, and how ligands, shapes, and isomers turn one formula into many compounds.",
    "content": {
      "mediaType": "text/markdown",
      "text": "<!-- quote 978 -->\r\n::: {.epigraph}\r\nThe hemoglobin in your blood, the chlorophyll in green plants, vitamin B-12, and the catalyst used in the manufacture of polyethylene all contain coordination compounds.\r\n\r\n— Neth, Flowers, Theopold, Langley, and Robinson, *Chemistry: Atoms First* (OpenStax), [@neth2017chemistry, p. 1067]\r\n:::\r\n\r\nA transition metal is an element that has — or readily forms — partially filled d orbitals: groups 3–11, laid out in three rows called transition series, with the f-block lanthanides and actinides set below as inner transition elements. Partially filled d orbitals are the source of the block's personality. Where main-group metals mostly settle into one or two charges, transition metals run wide ranges of oxidation states — manganese alone spans +2 to +7 — and their partially filled d subshells give their ions their famous colors, while d⁰ and d¹⁰ ions stay colorless. That same variability is why every transition-metal name carries a Roman numeral, and why those numerals matter more here than anywhere else in chemistry.\r\n\r\nWhat these metals build is the coordination compound: a central metal ion, acting as a Lewis acid, surrounded by ligands — ions or molecules such as ammonia, chloride, water, or cyanide — each donating a lone pair through a donor atom. The metal plus its attached ligands form the coordination sphere, written inside square brackets; ions outside the brackets are counter ions. Count the coordinate covalent bonds to the metal and you have its coordination number, and that count, more than anything else, dictates shape: two donors sit linear, four adopt a tetrahedron or — for d⁸ metals like platinum(II) — a square plane, and six arrange themselves octahedrally at right angles. Unlike main-group shapes, nonbonding d electrons do not budge the ligands.\r\n\r\nLigands differ in how many lone pairs they can offer — their denticity, literally their number of teeth. Monodentate ligands grip once. Bidentate ligands grip twice: ethylenediamine (en), with a nitrogen at each end, is the workhorse, and two of its bonds close a ring around the metal — a chelate, from the Greek for claw. Polydentate ligands grip many times at once; EDTA wraps a single metal in six bonds so tightly that it softens water by stripping out calcium and magnesium, and medicine borrows the trick as chelation therapy to clear toxic metals from blood. Heme is a chelate too — four nitrogens of one ligand clamping iron — which is how blood carries oxygen and chlorophyll clamps magnesium.\r\n\r\nCount teeth and you get shapes; compare complexes with the same formula and you get isomers. Geometric isomers place identical ligands on the same side (cis) or opposite sides (trans) around the metal — cisplatin, the platinum complex found in 1965 to inhibit cell division, is named for its cis arrangement. Optical isomers are nonsuperimposable mirror images, and chelates are their engine: wrap cobalt(III) in three ethylenediamines and the helix has a handedness no rotation can erase. Two more families change the wiring rather than the geometry: linkage isomers arise when an ambidentate ligand binds through either of two atoms — cyanide through carbon or nitrogen — and ionization isomers swap an anionic ligand inside the sphere with the counter ion outside it, so the two compounds release different ions in solution.\r\n\r\nNone of this is decorative. Coordination chemistry names its compounds through a system Alfred Werner founded more than a century ago — ligand prefixes, Roman numerals, -ate endings for anionic complexes — and its compounds run the modern world: industrial catalysts, water softeners, electroplating baths, the blue of copper phthalocyanine pigment, and the iron at the center of every hemoglobin molecule. Learn the metal, its retinue, and the rules of their assembly, and you can read a formula like [Co(en)₂Cl₂]⁺ the way you read a sentence."
    },
    "article": {
      "url": "https://essay.majerus.us/the-metal-and-its-retinue-how-coordination-chemistry-runs-the-world/",
      "title": "The Metal and Its Retinue: How Coordination Chemistry Runs the World",
      "summary": "From Alfred Werner's brackets to the color of blood: an extended companion to the transition-metal-coordination lesson.",
      "estimatedMinutes": 6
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
      "puzzleId": "transition-metal-coordination",
      "puzzleRevision": "fnv1a32:49fa457f",
      "board": {
        "width": 1140,
        "height": 740
      },
      "nodes": {
        "term:transition metal": {
          "x": 622.01,
          "y": 517.56,
          "pinned": false
        },
        "term:first transition series": {
          "x": 464.69,
          "y": 584.21,
          "pinned": false
        },
        "term:lanthanide series": {
          "x": 509.05,
          "y": 415.96,
          "pinned": false
        },
        "term:actinide series": {
          "x": 612.76,
          "y": 662.91,
          "pinned": false
        },
        "term:coordination compound": {
          "x": 448.68,
          "y": 113.9,
          "pinned": false
        },
        "term:central metal": {
          "x": 563.44,
          "y": 271.67,
          "pinned": false
        },
        "term:ligand": {
          "x": 571.86,
          "y": 164.16,
          "pinned": false
        },
        "term:donor atom": {
          "x": 662.31,
          "y": 202.89,
          "pinned": false
        },
        "term:coordination sphere": {
          "x": 607.35,
          "y": 42.48,
          "pinned": false
        },
        "term:monodentate ligand": {
          "x": 796.73,
          "y": 224.87,
          "pinned": false
        },
        "term:bidentate ligand": {
          "x": 844.65,
          "y": 77.36,
          "pinned": false
        },
        "term:polydentate ligand": {
          "x": 915.67,
          "y": 333.96,
          "pinned": false
        },
        "term:ethylenediamine": {
          "x": 943.26,
          "y": 184.55,
          "pinned": false
        },
        "term:linear complex": {
          "x": 283.86,
          "y": 575.98,
          "pinned": false
        },
        "term:tetrahedral complex": {
          "x": 349.28,
          "y": 438.84,
          "pinned": false
        },
        "term:square planar complex": {
          "x": 242.05,
          "y": 301.79,
          "pinned": false
        },
        "term:octahedral complex": {
          "x": 186.58,
          "y": 463.38,
          "pinned": false
        },
        "term:geometric isomer": {
          "x": 969.42,
          "y": 694.14,
          "pinned": false
        },
        "term:cis configuration": {
          "x": 1050.49,
          "y": 565.64,
          "pinned": false
        },
        "term:trans configuration": {
          "x": 802.05,
          "y": 452.99,
          "pinned": false
        },
        "term:optical isomer": {
          "x": 878.84,
          "y": 584.13,
          "pinned": false
        },
        "term:linkage isomer": {
          "x": 742.93,
          "y": 592.96,
          "pinned": false
        },
        "term:ionization isomer": {
          "x": 819.21,
          "y": 717,
          "pinned": false
        },
        "term:coordination number": {
          "x": 415.21,
          "y": 284.64,
          "pinned": false
        },
        "term:oxidation state": {
          "x": 652.11,
          "y": 375.05,
          "pinned": false
        },
        "term:chelate ring": {
          "x": 946.3,
          "y": 473.12,
          "pinned": false
        },
        "term:lone pair": {
          "x": 723.29,
          "y": 113.93,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4507.41,
        "score": 4507.408969862336
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-12T15:58:40.805Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "transition-metal-coordination",
      "puzzleRevision": "fnv1a32:49fa457f",
      "board": {
        "width": 1140,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 157.64,
          "y": 309.35,
          "pinned": false
        },
        "cluster:1": {
          "x": 570,
          "y": 155.84,
          "pinned": false
        },
        "cluster:2": {
          "x": 824.85,
          "y": 557.73,
          "pinned": false
        },
        "cluster:3": {
          "x": 315.15,
          "y": 557.73,
          "pinned": false
        },
        "cluster:4": {
          "x": 982.36,
          "y": 309.35,
          "pinned": false
        }
      },
      "bridges": {
        "term:coordination number": {
          "x": 416.71,
          "y": 367.5,
          "pinned": false
        },
        "term:oxidation state": {
          "x": 337.95,
          "y": 243.31,
          "pinned": false
        },
        "term:chelate ring": {
          "x": 1029.25,
          "y": 485.59,
          "pinned": false
        },
        "term:lone pair": {
          "x": 686.71,
          "y": 330.92,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "transition metal",
          "first transition series",
          "lanthanide series",
          "actinide series"
        ],
        "cluster:1": [
          "coordination compound",
          "central metal",
          "ligand",
          "donor atom",
          "coordination sphere"
        ],
        "cluster:2": [
          "monodentate ligand",
          "bidentate ligand",
          "polydentate ligand",
          "ethylenediamine"
        ],
        "cluster:3": [
          "linear complex",
          "tetrahedral complex",
          "square planar complex",
          "octahedral complex"
        ],
        "cluster:4": [
          "geometric isomer",
          "cis configuration",
          "trans configuration",
          "optical isomer",
          "linkage isomer",
          "ionization isomer"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "transition metal",
          "first transition series",
          "lanthanide series",
          "actinide series"
        ],
        "cluster:1": [
          "ligand",
          "coordination sphere",
          "coordination compound",
          "central metal",
          "donor atom"
        ],
        "cluster:2": [
          "bidentate ligand",
          "monodentate ligand",
          "polydentate ligand",
          "ethylenediamine"
        ],
        "cluster:3": [
          "octahedral complex",
          "square planar complex",
          "tetrahedral complex",
          "linear complex"
        ],
        "cluster:4": [
          "linkage isomer",
          "ionization isomer",
          "trans configuration",
          "cis configuration",
          "geometric isomer",
          "optical isomer"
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
        "totalLength": 1077.3476664060322
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:47:25.076Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "transition-metal-coordination",
      "puzzleRevision": "fnv1a32:49fa457f",
      "board": {
        "width": 1140,
        "height": 740
      },
      "nodes": {
        "term:transition metal": {
          "x": 828.81,
          "y": 172.54
        },
        "term:first transition series": {
          "x": 1000.61,
          "y": 140.54
        },
        "term:lanthanide series": {
          "x": 1066.45,
          "y": 314.11
        },
        "term:actinide series": {
          "x": 1060.73,
          "y": 466.41
        },
        "term:coordination compound": {
          "x": 945.19,
          "y": 605.81
        },
        "term:central metal": {
          "x": 798.8,
          "y": 368.3
        },
        "term:ligand": {
          "x": 902.08,
          "y": 705.05
        },
        "term:donor atom": {
          "x": 597.83,
          "y": 489.04
        },
        "term:coordination sphere": {
          "x": 744.34,
          "y": 701.06
        },
        "term:monodentate ligand": {
          "x": 110.54,
          "y": 310.93
        },
        "term:bidentate ligand": {
          "x": 70.4,
          "y": 192.1
        },
        "term:polydentate ligand": {
          "x": 338.69,
          "y": 314.01
        },
        "term:ethylenediamine": {
          "x": 154.96,
          "y": 22
        },
        "term:linear complex": {
          "x": 319.02,
          "y": 22
        },
        "term:tetrahedral complex": {
          "x": 474.44,
          "y": 22
        },
        "term:square planar complex": {
          "x": 651.36,
          "y": 33.37
        },
        "term:octahedral complex": {
          "x": 825.31,
          "y": 22
        },
        "term:geometric isomer": {
          "x": 608.37,
          "y": 625.37
        },
        "term:cis configuration": {
          "x": 504.41,
          "y": 718
        },
        "term:trans configuration": {
          "x": 274.67,
          "y": 718
        },
        "term:optical isomer": {
          "x": 253.8,
          "y": 411.98
        },
        "term:linkage isomer": {
          "x": 207.83,
          "y": 580.54
        },
        "term:ionization isomer": {
          "x": 82.73,
          "y": 499.09
        },
        "term:coordination number": {
          "x": 694.72,
          "y": 261.63
        },
        "term:oxidation state": {
          "x": 917.04,
          "y": 443.12
        },
        "term:chelate ring": {
          "x": 494.76,
          "y": 402.48
        },
        "term:lone pair": {
          "x": 662.14,
          "y": 397.75
        },
        "cluster:0": {
          "x": 918.93,
          "y": 293.97
        },
        "cluster:1": {
          "x": 763.28,
          "y": 532.36
        },
        "cluster:2": {
          "x": 270.73,
          "y": 190.97
        },
        "cluster:3": {
          "x": 515.74,
          "y": 196.13
        },
        "cluster:4": {
          "x": 411.1,
          "y": 546.21
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:47:18.540Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "auto",
    "savedAt": "2026-12-12T15:58:40.777Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
