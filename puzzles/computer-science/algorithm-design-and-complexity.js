// Generated from content/puzzles/algorithm-design-and-complexity.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "algorithm-design-and-complexity",
  "title": "How Algorithms Scale — Design Paradigms and Complexity",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "algorithms-data-structures"
  },
  "info": {
    "text": "How algorithms are measured as inputs grow, how problem structure dictates whether to divide, tabulate, or choose greedily, and where polynomial-time tractability hits the wall of NP-hardness.",
    "links": [
      {
        "href": "wiki:Analysis of algorithms"
      }
    ],
    "citations": [
      {
        "title": "50 Algorithms Every Programmer Should Know Second Edition",
        "author": "Ahmad, Imran",
        "year": "2023",
        "pages": "87–93"
      },
      {
        "title": "C# Data Structures and Algorithms",
        "author": "Jamro, Marcin",
        "year": "2024",
        "pages": "45–49"
      }
    ]
  },
  "clusters": [
    {
      "id": "asymptotic-analysis",
      "name": "Asymptotic cost analysis",
      "color": "teal",
      "fact": "Asymptotic analysis strips away hardware speed and constant factors to classify how running time and auxiliary memory scale with input size — using Big-O for upper bounds, Big-Omega for lower bounds, and Big-Theta when both bounds meet.",
      "terms": [
        "Big-O notation",
        "Big-Omega notation",
        "Big-Theta notation",
        "space complexity"
      ],
      "seeds": [
        "Big-O notation",
        "Big-Omega notation"
      ],
      "termInfo": {
        "Big-O notation": {
          "text": "Asymptotic upper bound O(f(n)) expressing that an algorithm's growth rate never exceeds a constant multiple of f(n) for sufficiently large inputs.",
          "links": [
            {
              "href": "wiki:Big O notation"
            }
          ]
        },
        "Big-Omega notation": {
          "text": "Asymptotic lower bound Ω(f(n)) stating that an algorithm or problem requires at least a constant multiple of f(n) work for sufficiently large inputs.",
          "links": [
            {
              "href": "wiki:Big O notation"
            }
          ]
        },
        "Big-Theta notation": {
          "text": "Asymptotic tight bound Θ(f(n)) holding when a function is bounded both above by O(f(n)) and below by Ω(f(n)).",
          "links": [
            {
              "href": "wiki:Big O notation"
            }
          ]
        },
        "space complexity": {
          "text": "How much auxiliary memory (tables, buffers, and call-stack frames) an algorithm requires as input size grows, often traded directly against running time.",
          "links": [
            {
              "href": "wiki:Space complexity"
            }
          ]
        }
      },
      "info": {
        "text": "Mathematical notation and resource metrics describing how time and memory requirements grow as input size increases.",
        "links": [
          {
            "href": "wiki:Asymptotic computational complexity"
          }
        ]
      }
    },
    {
      "id": "divide-and-conquer",
      "name": "Divide-and-conquer algorithms",
      "color": "blue",
      "fact": "Divide-and-conquer breaks a problem into smaller independent subproblems, solves each recursively down to a base case, and combines their answers — turning quadratic scans and multiplications into O(n log n) or sub-quadratic bounds whenever subproblems do not overlap.",
      "terms": [
        "merge sort",
        "quicksort",
        "binary search",
        "Karatsuba algorithm",
        "fast Fourier transform"
      ],
      "seeds": [
        "merge sort",
        "quicksort"
      ],
      "termInfo": {
        "Karatsuba algorithm": {
          "text": "Divide-and-conquer integer multiplication that replaces four half-size products with three, reducing grade-school O(n²) work to roughly O(n^1.585).",
          "links": [
            {
              "href": "wiki:Karatsuba algorithm"
            }
          ]
        },
        "binary search": {
          "text": "Halves a sorted search interval on every comparison, locating a target or proving its absence in O(log n) steps.",
          "links": [
            {
              "href": "wiki:Binary search"
            }
          ]
        },
        "fast Fourier transform": {
          "text": "Computes the discrete Fourier transform in O(n log n) instead of O(n²) by recursively splitting even- and odd-indexed inputs and combining with roots of unity.",
          "links": [
            {
              "href": "wiki:Fast Fourier transform"
            }
          ]
        },
        "merge sort": {
          "text": "Splits an array in half, sorts each half recursively, and merges them linearly for guaranteed O(n log n) worst-case time at O(n) extra space.",
          "links": [
            {
              "href": "wiki:Merge sort"
            }
          ]
        },
        "quicksort": {
          "text": "Partitions elements around a pivot in place and recurses on both sides, averaging O(n log n) time while risking O(n²) on poor pivots.",
          "links": [
            {
              "href": "wiki:Quicksort"
            }
          ]
        }
      },
      "info": {
        "text": "Recursive algorithms that partition a problem into disjoint subproblems and merge their independent solutions.",
        "links": [
          {
            "href": "wiki:Divide-and-conquer algorithm"
          }
        ]
      }
    },
    {
      "id": "dynamic-programming",
      "name": "Dynamic programming",
      "color": "amber",
      "fact": "Dynamic programming solves optimization and counting problems whose subproblems overlap heavily: instead of recomputing the same subproblem exponentially many times, it computes each once and stores it via top-down memoization or bottom-up tabulation.",
      "terms": [
        "memoization",
        "tabulation",
        "overlapping subproblems",
        "0/1 knapsack",
        "edit distance"
      ],
      "seeds": [
        "memoization",
        "tabulation"
      ],
      "termInfo": {
        "0/1 knapsack": {
          "text": "Choosing indivisible items of given weights and values to maximize total value under a capacity limit — a classic case where greedy value-per-weight ratios fail and DP finds the exact optimum.",
          "links": [
            {
              "href": "wiki:Knapsack problem"
            }
          ]
        },
        "edit distance": {
          "text": "Minimum character insertions, deletions, and substitutions transforming one string into another, solved by filling a 2D dynamic-programming table of prefix pairs.",
          "links": [
            {
              "href": "wiki:Edit distance"
            }
          ]
        },
        "memoization": {
          "text": "Top-down dynamic programming that caches recursive call results keyed by subproblem parameters so repeated subproblems return immediately.",
          "links": [
            {
              "href": "wiki:Memoization"
            }
          ]
        },
        "overlapping subproblems": {
          "text": "The structural condition where recursive decomposition repeatedly reaches the exact same smaller subproblems, making caching dramatically faster than pure divide-and-conquer.",
          "links": [
            {
              "href": "wiki:Overlapping subproblems"
            }
          ]
        },
        "tabulation": {
          "text": "Bottom-up dynamic programming that fills a table iteratively from smallest subproblems upward, avoiding recursive call overhead and stack limits.",
          "links": [
            {
              "href": "wiki:Dynamic programming"
            }
          ]
        }
      },
      "info": {
        "text": "Tabular and cached optimization over overlapping subproblems, avoiding exponential recomputation.",
        "links": [
          {
            "href": "wiki:Dynamic programming"
          }
        ]
      }
    },
    {
      "id": "greedy-algorithms",
      "name": "Greedy algorithms",
      "color": "magenta",
      "fact": "Greedy algorithms build a solution step by step by committing irrevocably to the locally best option at each stage — delivering fast, exact global optima only when the greedy choice property proves that a local best never blocks the global best.",
      "terms": [
        "greedy choice property",
        "Huffman coding",
        "Kruskal's algorithm",
        "interval scheduling"
      ],
      "seeds": [
        "greedy choice property",
        "Huffman coding"
      ],
      "termInfo": {
        "Huffman coding": {
          "text": "Greedy lossless compression that repeatedly merges the two lowest-frequency symbols to produce an optimal prefix-free binary code.",
          "links": [
            {
              "href": "wiki:Huffman coding"
            }
          ]
        },
        "Kruskal's algorithm": {
          "text": "Greedy minimum-spanning-tree algorithm that considers edges from lightest to heaviest, adding each edge that connects two separate components without forming a cycle.",
          "links": [
            {
              "href": "wiki:Kruskal's algorithm"
            }
          ]
        },
        "greedy choice property": {
          "text": "The structural guarantee that committing to a locally optimal choice can always be extended into a globally optimal solution without backtracking.",
          "links": [
            {
              "href": "wiki:Greedy algorithm"
            }
          ]
        },
        "interval scheduling": {
          "text": "Selecting the largest set of non-overlapping intervals by greedily picking the compatible activity with the earliest finish time.",
          "links": [
            {
              "href": "wiki:Interval scheduling"
            }
          ]
        }
      },
      "info": {
        "text": "Irrevocable step-by-step local optimization and the classic problems where local optimality guarantees global optimality.",
        "links": [
          {
            "href": "wiki:Greedy algorithm"
          }
        ]
      }
    },
    {
      "id": "complexity-classes",
      "name": "Tractability and complexity classes",
      "color": "olive",
      "fact": "Complexity classes separate problems solvable in polynomial time (P) from those merely verifiable in polynomial time (NP) — with NP-complete problems anchoring the hardest decisions inside NP and NP-hard problems extending at least that far beyond it.",
      "terms": [
        "class P",
        "class NP",
        "NP-complete",
        "NP-hard",
        "Boolean satisfiability",
        "traveling salesperson problem"
      ],
      "seeds": [
        "class P",
        "class NP"
      ],
      "termInfo": {
        "Boolean satisfiability": {
          "text": "Deciding whether a Boolean formula has a truth assignment making it true — the first problem proven NP-complete (Cook–Levin theorem).",
          "links": [
            {
              "href": "wiki:Boolean satisfiability problem"
            }
          ]
        },
        "NP-complete": {
          "text": "Problems inside NP to which every other problem in NP reduces in polynomial time; solving any one in polynomial time would collapse P = NP.",
          "links": [
            {
              "href": "wiki:NP-completeness"
            }
          ]
        },
        "NP-hard": {
          "text": "Problems at least as hard as every problem in NP (including optimization problems like TSP), whether or not a proposed solution can be verified in polynomial time.",
          "links": [
            {
              "href": "wiki:NP-hardness"
            }
          ]
        },
        "class NP": {
          "text": "Decision problems for which a proposed solution (certificate) can be verified by a deterministic algorithm in polynomial time.",
          "links": [
            {
              "href": "wiki:NP (complexity)"
            }
          ]
        },
        "class P": {
          "text": "Decision problems solvable by a deterministic algorithm in polynomial time O(n^k), the standard boundary of tractable computation.",
          "links": [
            {
              "href": "wiki:P (complexity)"
            }
          ]
        },
        "traveling salesperson problem": {
          "text": "Finding the shortest tour visiting every city once and returning to the start — a canonical NP-hard optimization problem tackled in practice with approximations and heuristics.",
          "links": [
            {
              "href": "wiki:Travelling salesman problem"
            }
          ]
        }
      },
      "info": {
        "text": "The formal hierarchy separating tractable polynomial-time computation from problems verifiable in polynomial time or harder.",
        "links": [
          {
            "href": "wiki:Complexity class"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "recurrence-relation",
      "term": "recurrence relation",
      "clusters": [
        1,
        0
      ],
      "fact": "A divide-and-conquer algorithm expresses its running time as a recurrence relation — such as T(n) = 2T(n/2) + O(n) for merge sort — which asymptotic analysis solves (for instance via the Master Theorem) into a closed-form Big-Theta bound.",
      "info": {
        "text": "An equation defining a recursive algorithm's cost in terms of its cost on smaller subproblems, bridging recursive structure to closed-form asymptotic bounds.",
        "links": [
          {
            "href": "wiki:Recurrence relation"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "merge sort",
        "Big-Theta notation"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    },
    {
      "id": "optimal-substructure",
      "term": "optimal substructure",
      "clusters": [
        2,
        3
      ],
      "fact": "Both dynamic programming and greedy algorithms require optimal substructure — an optimal global solution built from optimal solutions to subproblems. They diverge on what comes next: greedy commits to one local choice when the greedy choice property holds, while DP caches all overlapping subproblems when local choices can mislead.",
      "info": {
        "text": "The property that an optimal solution to a problem contains within it optimal solutions to its subproblems.",
        "links": [
          {
            "href": "wiki:Optimal substructure"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "overlapping subproblems",
        "greedy choice property"
      ]
    },
    {
      "id": "polynomial-time-reduction",
      "term": "polynomial-time reduction",
      "clusters": [
        0,
        4
      ],
      "fact": "Complexity classes classify difficulty using polynomial-time reductions: transforming any instance of problem A into an instance of problem B in O(n^k) time proves B is at least as hard as A, anchoring the definitions of NP-complete and NP-hard.",
      "info": {
        "text": "A polynomial-time transformation from one problem into another used to compare hardness and prove NP-completeness.",
        "links": [
          {
            "href": "wiki:Polynomial-time reduction"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Big-O notation",
        "NP-complete"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 4
      }
    },
    {
      "id": "pseudo-polynomial-time",
      "term": "pseudo-polynomial time",
      "clusters": [
        2,
        4
      ],
      "fact": "Dynamic programming solves 0/1 knapsack in O(nW) time, which looks polynomial — until you notice W is the numerical capacity rather than the number of bits needed to write W (log W). Pseudo-polynomial time explains why a DP table can solve an NP-hard problem without placing it in class P.",
      "info": {
        "text": "Running time polynomial in the numeric value of an input parameter, yet exponential in the length of its binary encoding.",
        "links": [
          {
            "href": "wiki:Pseudo-polynomial time"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "0/1 knapsack",
        "class P"
      ]
    },
    {
      "id": "approximation-algorithm",
      "term": "approximation algorithm",
      "clusters": [
        3,
        4
      ],
      "fact": "When an optimization problem like the traveling salesperson problem is NP-hard, exact polynomial-time solutions are unavailable; greedy rules and structured heuristics yield polynomial-time approximation algorithms with provable bounds on how far the answer can stray from optimal.",
      "info": {
        "text": "A polynomial-time algorithm for an NP-hard optimization problem that returns a near-optimal solution with a provable quality guarantee.",
        "links": [
          {
            "href": "wiki:Approximation algorithm"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "traveling salesperson problem"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 4
      }
    }
  ],
  "lenses": [
    {
      "id": "asymptotic-bound-trio",
      "prompt": "Asymptotic analysis uses three Greek-letter notations to bound how running time grows with input size — an upper bound, a lower bound, and a tight bound matching both. Select all three.",
      "explanation": "Big-O bounds growth from above, Big-Omega bounds growth from below, and Big-Theta applies when upper and lower asymptotic rates match. Space complexity names the memory resource being measured rather than one of the three Greek-letter asymptotic bound notations.",
      "targets": [
        "Big-O notation",
        "Big-Omega notation",
        "Big-Theta notation"
      ],
      "reasons": {
        "Big-O notation": "Asymptotic upper bound on growth rate.",
        "Big-Omega notation": "Asymptotic lower bound on growth rate.",
        "Big-Theta notation": "Asymptotic tight bound when upper and lower bounds match."
      }
    },
    {
      "id": "dp-execution-orders",
      "prompt": "Dynamic programming avoids recomputing identical subproblems in two opposite execution orders: one caches answers lazily during top-down recursion, and one fills a table iteratively from the smallest subproblems upward. Select both techniques.",
      "explanation": "Memoization is top-down dynamic programming that caches recursive subproblem calls on demand; tabulation is bottom-up dynamic programming that fills a table iteratively from smallest subproblems upward. Overlapping subproblems is the problem property that motivates both rather than an execution strategy.",
      "targets": [
        "memoization",
        "tabulation"
      ],
      "reasons": {
        "memoization": "Top-down caching of recursive subproblem results on demand.",
        "tabulation": "Bottom-up iterative filling of a subproblem table without recursion overhead."
      }
    },
    {
      "id": "p-np-and-sat",
      "prompt": "The central open question in computer science asks whether every problem whose answer can be verified quickly can also be solved quickly. Select the class for polynomial-time solving, the class for polynomial-time verification, and the first problem proven as hard as every problem in the verification class.",
      "explanation": "Class P contains decision problems solvable in polynomial time; class NP contains decision problems whose candidate solutions can be verified in polynomial time; and Boolean satisfiability (SAT) was the first problem proven NP-complete by the Cook–Levin theorem.",
      "targets": [
        "class P",
        "class NP",
        "Boolean satisfiability"
      ],
      "reasons": {
        "Boolean satisfiability": "The first problem proven NP-complete (Cook–Levin theorem).",
        "class NP": "Decision problems whose proposed solutions can be verified in polynomial time.",
        "class P": "Decision problems solvable by a deterministic algorithm in polynomial time."
      }
    },
    {
      "id": "dp-vs-greedy-fork",
      "prompt": "Dynamic programming and greedy algorithms share one foundational structural requirement before splitting apart: when subproblems recur across choices, DP caches them; when a local choice never needs revisiting, greedy commits immediately. Select the shared bridge requirement and the two properties that tell you which paradigm fits.",
      "explanation": "Optimal substructure is the shared foundation bridge required by both dynamic programming and greedy algorithms. From there, overlapping subproblems points to DP caching while the greedy choice property licenses irrevocable local decisions.",
      "targets": [
        "optimal substructure",
        "overlapping subproblems",
        "greedy choice property"
      ],
      "reasons": {
        "greedy choice property": "Guarantees that an irrevocable locally optimal step still leads to a global optimum.",
        "optimal substructure": "The shared bridge property that optimal global solutions contain optimal subproblem solutions.",
        "overlapping subproblems": "Indicates that recursive calls revisit identical subproblems and benefit from DP caching."
      }
    },
    {
      "id": "knapsack-pseudo-polynomial",
      "prompt": "Dynamic programming solves an NP-hard packing problem in O(nW) time, yet this does not place it in class P because capacity W is exponential in its bit length. Select that packing problem, the polynomial-time class it still escapes, and the bridge term naming this deceptive runtime scaling.",
      "explanation": "0/1 knapsack is solved by dynamic programming in O(nW) time, which depends polynomially on the numeric value of capacity W rather than its bit length (log W) — pseudo-polynomial time — so it does not place the problem inside class P.",
      "targets": [
        "0/1 knapsack",
        "class P",
        "pseudo-polynomial time"
      ],
      "reasons": {
        "0/1 knapsack": "The indivisible packing problem solved by DP in O(nW) time.",
        "class P": "The class of problems solvable in time polynomial in input bit length.",
        "pseudo-polynomial time": "The bridge concept naming algorithms polynomial in numeric value yet exponential in input bit length."
      }
    },
    {
      "id": "approximating-np-hard-tsp",
      "prompt": "When a route-optimization problem is proven at least as hard as all of NP via polynomial-time reduction, exact solutions blow up exponentially — so practitioners trade perfection for bounded-error speed. Select the classic route-optimization problem, its hardness class (which does not require the optimization form to lie inside NP), and the bridge concept for fast near-optimal solutions.",
      "explanation": "The traveling salesperson problem (TSP) in its optimization form is NP-hard (not necessarily inside NP as a decision problem); because exact tours explode exponentially, practitioners rely on polynomial-time approximation algorithms to achieve near-optimal tours with provable error bounds.",
      "targets": [
        "traveling salesperson problem",
        "NP-hard",
        "approximation algorithm"
      ],
      "reasons": {
        "NP-hard": "Class of problems at least as hard as all of NP, including optimization problems outside NP.",
        "approximation algorithm": "The bridge concept for polynomial-time algorithms delivering provably near-optimal answers to NP-hard problems.",
        "traveling salesperson problem": "Classic NP-hard optimization problem seeking the shortest tour visiting every city once."
      }
    }
  ],
  "lensMode": "sequential",
  "preSolve": false,
  "relatedPuzzles": {
    "entries": [
      {
        "id": "trees-heaps-and-graphs",
        "reason": "Shows these paradigms operating on real structures — Dijkstra's greedy vertex settling, Bellman-Ford's repeated relaxation, and logarithmic height bounds in search trees and heaps."
      },
      {
        "id": "linear-and-associative-structures",
        "reason": "Explores the memory layouts, collision control, and amortized resizing that make O(1) array indexing and hash-table memoization possible in practice."
      },
      {
        "id": "aligning-biological-sequences",
        "reason": "Applies dynamic programming directly to a concrete scientific domain — using 2D recurrence tables to align DNA and protein sequences just like edit distance."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How Algorithms Scale: Cost Bounds, Paradigms, and Complexity Classes",
    "summary": "How asymptotic notation bounds scaling, how divide-and-conquer, dynamic programming, and greedy algorithms split along subproblem structure, and where polynomial-time tractability meets NP-hardness.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "A clever data structure speeds up individual operations, but solving a whole problem reliably at scale demands two further tools: a language for measuring how cost grows with input size, and a map of algorithm design strategies matched to problem structure. This lesson examines how asymptotic notation measures growth, how divide-and-conquer, dynamic programming, and greedy algorithms split apart on the geometry of subproblems, and where polynomial-time tractability ends.\r\n\r\n## Measuring growth: asymptotic bounds and recurrences\r\n\r\nWall-clock seconds depend on hardware, compilers, and background load; **asymptotic analysis** strips those constants away to ask how running time or **space complexity** scales as input size `n` grows large. Three notations keep claims honest: **Big-O notation** states an upper bound (growth is at most proportional to `f(n)`), **Big-Omega notation** states a lower bound (at least proportional to `f(n)`), and **Big-Theta notation** states a tight bound when upper and lower rates match. Marcin Jamro underscores why scaling matters practically: an exact route delivered an hour late is worse than a good-enough route delivered in seconds.\r\n\r\nWhen an algorithm calls itself on smaller inputs, its cost forms a **recurrence relation** — for example, `T(n) = 2T(n/2) + O(n)` for **merge sort** — which resolves directly to a closed-form `Θ(n log n)` bound.\r\n\r\n## Divide-and-conquer: independent subproblems\r\n\r\n**Divide-and-conquer** splits a problem into disjoint smaller instances, solves each recursively, and merges the answers. **Binary search** halves a sorted interval in `O(log n)`; **merge sort** and **quicksort** break sorting down to `O(n log n)` (with quicksort trading guaranteed worst-case bounds for in-place speed); the **Karatsuba algorithm** multiplies large integers faster than grade-school `O(n²)` by computing three half-size products instead of four; and the **fast Fourier transform** cuts signal transforms from `O(n²)` to `O(n log n)`. Divide-and-conquer shines specifically because its subproblems are *independent* — no branch duplicates another branch's work.\r\n\r\n## Dynamic programming vs. greedy choice\r\n\r\nWhen subproblems collide and repeat, pure divide-and-conquer wastes exponential work solving identical subproblems over and over. **Dynamic programming** solves each subproblem once and reuses the stored result, either top-down through **memoization** (caching recursive calls) or bottom-up through **tabulation** (filling an iterative table from smallest subproblems upward). Classic applications include **edit distance** between strings and the **0/1 knapsack** packing problem.\r\n\r\nImran Ahmad captures both the origin of the name and the exact structural break from divide-and-conquer:\r\n\r\n<!-- quote 975 -->\r\n> Dynamic programming is a strategy proposed in the 1950s by Richard Bellman to optimize certain classes of algorithms. Note that in dynamic programming, the word “programming” refers to the use of a tabular method and has nothing to do with writing code. In contrast to the divide and conquer strategy, dynamic programming is applicable when the subproblems are not independent.\r\n\r\n— Imran Ahmad, *50 Algorithms Every Programmer Should Know Second Edition*, p. 90\r\n\r\n::: {.note .definition}\r\n**The fork between DP and greedy.** Both paradigms rely on **optimal substructure** — an optimal global answer composed from optimal subproblem answers. They split on what happens next: dynamic programming requires **overlapping subproblems** and stores alternatives across choices, whereas a **greedy algorithm** requires the **greedy choice property**, guaranteeing that committing irrevocably to the locally best step never locks out the global optimum.\r\n:::\r\n\r\nWhen the greedy choice property holds — as in **Huffman coding**, **Kruskal's algorithm** for minimum spanning trees, and **interval scheduling** by earliest finish time — greedy algorithms deliver exact optima faster than DP. When it fails (as in 0/1 knapsack), local greed misses the global optimum. Marcin Jamro states the bargain crisply:\r\n\r\n<!-- quote 976 -->\r\n> A greedy algorithm builds the solution piece by piece by choosing the best option in each step, not concerned about the overall solution, and being short-sighted in its operation. For this reason, there is no guarantee that the final result is optimal. However, in many scenarios, using the local optimal solutions can lead to global optimal solutions or can be good enough.\r\n\r\n— Marcin Jamro, *C# Data Structures and Algorithms*, p. 46\r\n\r\n## Tractability, reductions, and the edge of NP\r\n\r\nNot every problem yields to a fast exact algorithm. **Class P** gathers decision problems solvable in polynomial time `O(n^k)`. **Class NP** gathers decision problems whose proposed answer (certificate) can be *verified* in polynomial time. Using **polynomial-time reductions** — translating any instance of one problem into another within polynomial cost — complexity theory identifies **NP-complete** problems (the hardest problems inside NP, starting with **Boolean satisfiability**) and **NP-hard** problems (at least as hard as all of NP, including optimization problems like the **traveling salesperson problem**).\r\n\r\n::: {.note .insight}\r\nTwo subtle traps guard the border of tractability. First, solving 0/1 knapsack via dynamic programming takes `O(nW)` — **pseudo-polynomial time**, polynomial in the numeric capacity `W` but exponential in the number of bits (`log W`) needed to write `W`, so it does not put knapsack in P. Second, when exact solutions hit NP-hardness, greedy and heuristic ideas return as **approximation algorithms**, trading exact perfection for polynomial-time speed with provable error bounds.\r\n:::"
    },
    "article": {
      "url": "https://essay.majerus.us/the-geometry-of-problem-solving-decomposition-reuse-and-the-wall-of-complexity/",
      "title": "The Geometry of Problem Solving: Decomposition, Reuse, and the Wall of Complexity",
      "summary": "How asymptotic bounds measure scaling, why divide-and-conquer, dynamic programming, and greedy algorithms split along the structure of subproblems, and where polynomial-time computation hits NP-hardness.",
      "estimatedMinutes": 7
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
    "star": {
      "schemaVersion": 1,
      "puzzleId": "algorithm-design-and-complexity",
      "puzzleRevision": "fnv1a32:02c9ffcc",
      "board": {
        "width": 1290,
        "height": 840
      },
      "nodes": {
        "term:Big-O notation": {
          "x": 847.7,
          "y": 376.43
        },
        "term:Big-Omega notation": {
          "x": 1013.21,
          "y": 210.44
        },
        "term:Big-Theta notation": {
          "x": 1170.04,
          "y": 412.84
        },
        "term:space complexity": {
          "x": 1192.93,
          "y": 249.46
        },
        "term:merge sort": {
          "x": 969.53,
          "y": 561.56
        },
        "term:quicksort": {
          "x": 1175.73,
          "y": 601.02
        },
        "term:binary search": {
          "x": 1135.84,
          "y": 700.11
        },
        "term:Karatsuba algorithm": {
          "x": 1030.18,
          "y": 798
        },
        "term:fast Fourier transform": {
          "x": 793.26,
          "y": 791.05
        },
        "term:memoization": {
          "x": 647.31,
          "y": 60.87
        },
        "term:tabulation": {
          "x": 814.38,
          "y": 42.99
        },
        "term:overlapping subproblems": {
          "x": 598.24,
          "y": 171.85
        },
        "term:0/1 knapsack": {
          "x": 773.1,
          "y": 231.58
        },
        "term:edit distance": {
          "x": 1009.59,
          "y": 56.9
        },
        "term:greedy choice property": {
          "x": 415.84,
          "y": 237.62
        },
        "term:Huffman coding": {
          "x": 122.64,
          "y": 415.17
        },
        "term:Kruskal's algorithm": {
          "x": 108.73,
          "y": 265.93
        },
        "term:interval scheduling": {
          "x": 247.19,
          "y": 164.91
        },
        "term:class P": {
          "x": 533,
          "y": 561.5
        },
        "term:class NP": {
          "x": 580.86,
          "y": 798
        },
        "term:NP-complete": {
          "x": 616,
          "y": 691.66
        },
        "term:NP-hard": {
          "x": 266.1,
          "y": 798
        },
        "term:Boolean satisfiability": {
          "x": 143.75,
          "y": 730.26
        },
        "term:traveling salesperson problem": {
          "x": 420.55,
          "y": 450.25
        },
        "term:recurrence relation": {
          "x": 934.61,
          "y": 472.73
        },
        "term:optimal substructure": {
          "x": 383.53,
          "y": 55.65
        },
        "term:polynomial-time reduction": {
          "x": 720.37,
          "y": 529.14
        },
        "term:pseudo-polynomial time": {
          "x": 639.4,
          "y": 361.07
        },
        "term:approximation algorithm": {
          "x": 224.98,
          "y": 541.66
        },
        "cluster:0": {
          "x": 1045.91,
          "y": 332.76
        },
        "cluster:1": {
          "x": 885.65,
          "y": 659.31
        },
        "cluster:2": {
          "x": 832.71,
          "y": 127.87
        },
        "cluster:3": {
          "x": 266.01,
          "y": 328.75
        },
        "cluster:4": {
          "x": 390.3,
          "y": 682.74
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-12T14:26:04.958Z"
    },
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "algorithm-design-and-complexity",
      "puzzleRevision": "fnv1a32:02c9ffcc",
      "board": {
        "width": 1290,
        "height": 840
      },
      "nodes": {
        "term:Big-O notation": {
          "x": 762.54,
          "y": 298.86,
          "pinned": true
        },
        "term:Big-Omega notation": {
          "x": 624.78,
          "y": 120.42,
          "pinned": true
        },
        "term:Big-Theta notation": {
          "x": 857.19,
          "y": 212.63,
          "pinned": true
        },
        "term:space complexity": {
          "x": 774.64,
          "y": 45.49,
          "pinned": true
        },
        "term:merge sort": {
          "x": 1024.78,
          "y": 242.65,
          "pinned": false
        },
        "term:quicksort": {
          "x": 1112.24,
          "y": 109.59,
          "pinned": true
        },
        "term:binary search": {
          "x": 1151.63,
          "y": 222.34,
          "pinned": false
        },
        "term:Karatsuba algorithm": {
          "x": 1152.88,
          "y": 407.17,
          "pinned": true
        },
        "term:fast Fourier transform": {
          "x": 954.36,
          "y": 366.96,
          "pinned": true
        },
        "term:memoization": {
          "x": 978.65,
          "y": 605.21,
          "pinned": true
        },
        "term:tabulation": {
          "x": 1121.69,
          "y": 532,
          "pinned": true
        },
        "term:overlapping subproblems": {
          "x": 854.11,
          "y": 683.95,
          "pinned": true
        },
        "term:0/1 knapsack": {
          "x": 829.74,
          "y": 507.41,
          "pinned": true
        },
        "term:edit distance": {
          "x": 1094.61,
          "y": 677.36,
          "pinned": true
        },
        "term:greedy choice property": {
          "x": 456.2,
          "y": 727.86,
          "pinned": true
        },
        "term:Huffman coding": {
          "x": 346.68,
          "y": 793.17,
          "pinned": true
        },
        "term:Kruskal's algorithm": {
          "x": 638.85,
          "y": 789.9,
          "pinned": true
        },
        "term:interval scheduling": {
          "x": 415.73,
          "y": 585.54,
          "pinned": false
        },
        "term:class P": {
          "x": 324.83,
          "y": 332.6,
          "pinned": false
        },
        "term:class NP": {
          "x": 385.46,
          "y": 148.84,
          "pinned": false
        },
        "term:NP-complete": {
          "x": 477.61,
          "y": 350.4,
          "pinned": true
        },
        "term:NP-hard": {
          "x": 257.69,
          "y": 166.95,
          "pinned": true
        },
        "term:Boolean satisfiability": {
          "x": 180.1,
          "y": 256.17,
          "pinned": false
        },
        "term:traveling salesperson problem": {
          "x": 223.36,
          "y": 468.37,
          "pinned": false
        },
        "term:recurrence relation": {
          "x": 938.45,
          "y": 103.67,
          "pinned": true
        },
        "term:optimal substructure": {
          "x": 621.73,
          "y": 630.31,
          "pinned": true
        },
        "term:polynomial-time reduction": {
          "x": 515.2,
          "y": 237.69,
          "pinned": true
        },
        "term:pseudo-polynomial time": {
          "x": 539.72,
          "y": 486.72,
          "pinned": true
        },
        "term:approximation algorithm": {
          "x": 238.48,
          "y": 638,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 6127.73,
        "score": 6127.729993062614
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-12T14:27:51.784Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "algorithm-design-and-complexity",
      "puzzleRevision": "fnv1a32:02c9ffcc",
      "board": {
        "width": 1290,
        "height": 840
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 752.25,
          "y": 212.58,
          "pinned": true
        },
        "cluster:1": {
          "x": 1097.58,
          "y": 359.56,
          "pinned": true
        },
        "cluster:2": {
          "x": 900.53,
          "y": 645.86,
          "pinned": true
        },
        "cluster:3": {
          "x": 449.05,
          "y": 666.72,
          "pinned": true
        },
        "cluster:4": {
          "x": 252.99,
          "y": 305.93,
          "pinned": true
        }
      },
      "bridges": {
        "term:recurrence relation": {
          "x": 990.09,
          "y": 139.42,
          "pinned": true
        },
        "term:optimal substructure": {
          "x": 657.48,
          "y": 552.85,
          "pinned": true
        },
        "term:polynomial-time reduction": {
          "x": 496.33,
          "y": 195.98,
          "pinned": true
        },
        "term:pseudo-polynomial time": {
          "x": 576.46,
          "y": 399.33,
          "pinned": true
        },
        "term:approximation algorithm": {
          "x": 177.9,
          "y": 550.61,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Big-O notation",
          "Big-Omega notation",
          "Big-Theta notation",
          "space complexity"
        ],
        "cluster:1": [
          "merge sort",
          "quicksort",
          "binary search",
          "Karatsuba algorithm",
          "fast Fourier transform"
        ],
        "cluster:2": [
          "memoization",
          "tabulation",
          "overlapping subproblems",
          "0/1 knapsack",
          "edit distance"
        ],
        "cluster:3": [
          "greedy choice property",
          "Huffman coding",
          "Kruskal's algorithm",
          "interval scheduling"
        ],
        "cluster:4": [
          "class P",
          "class NP",
          "NP-complete",
          "NP-hard",
          "Boolean satisfiability",
          "traveling salesperson problem"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "space complexity",
          "Big-Omega notation",
          "Big-Theta notation",
          "Big-O notation"
        ],
        "cluster:1": [
          "merge sort",
          "Karatsuba algorithm",
          "fast Fourier transform",
          "binary search",
          "quicksort"
        ],
        "cluster:2": [
          "tabulation",
          "0/1 knapsack",
          "overlapping subproblems",
          "edit distance",
          "memoization"
        ],
        "cluster:3": [
          "Kruskal's algorithm",
          "greedy choice property",
          "interval scheduling",
          "Huffman coding"
        ],
        "cluster:4": [
          "NP-hard",
          "NP-complete",
          "traveling salesperson problem",
          "Boolean satisfiability",
          "class NP",
          "class P"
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
        "totalLength": 2154.2450969240754
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-12T14:28:55.642Z"
    }
  },
  "board": {
    "sizeFactor": 1.25,
    "source": "author",
    "savedAt": "2026-12-12T14:28:58.127Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
