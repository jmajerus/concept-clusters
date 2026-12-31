// Generated from content/puzzles/trees-heaps-and-graphs.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "trees-heaps-and-graphs",
  "title": "Branching and Connecting — Trees, Heaps, and Graphs",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "algorithms-data-structures"
  },
  "info": {
    "text": "How non-linear structures branch to keep keys searchable, relax ordering to serve priorities, and generalize into arbitrary graphs — along with the representations and traversals that navigate them.",
    "links": [
      {
        "href": "wiki:Tree (abstract data type)"
      }
    ],
    "citations": [
      {
        "title": "A Common-Sense Guide to Data Structures and Algorithms in Python, Volume 1",
        "author": "Wengrow, Jay",
        "publisher": "The Pragmatic Bookshelf, LLC",
        "year": "2025",
        "pages": "chs. 15–18"
      },
      {
        "title": "A Common-Sense Guide to Data Structures and Algorithms in Python, Volume 2",
        "author": "Wengrow, Jay",
        "publisher": "The Pragmatic Bookshelf, LLC",
        "year": "2025",
        "pages": "ch. 6"
      },
      {
        "title": "50 Algorithms Every Programmer Should Know Second Edition",
        "author": "Ahmad, Imran",
        "year": "2023",
        "pages": "122–127"
      },
      {
        "title": "C# Data Structures and Algorithms",
        "author": "Jamro, Marcin",
        "year": "2024",
        "pages": "230, 344"
      }
    ]
  },
  "clusters": [
    {
      "id": "search-trees",
      "name": "Search and prefix trees",
      "color": "teal",
      "fact": "Search and prefix trees organize keys along branching root-to-leaf paths so lookup follows structure rather than scanning linearly — requiring self-balancing rules (rotations or multi-way splits) to stop skewed insertions from collapsing height from O(log n) to O(n).",
      "terms": [
        "binary search tree",
        "red-black tree",
        "AVL tree",
        "B-tree",
        "trie"
      ],
      "seeds": [
        "binary search tree",
        "red-black tree"
      ],
      "termInfo": {
        "AVL tree": {
          "text": "A strictly height-balanced binary search tree requiring every node's left and right subtree heights to differ by at most 1, trading extra update rotations for shallower lookups.",
          "links": [
            {
              "href": "wiki:AVL tree"
            }
          ]
        },
        "B-tree": {
          "text": "A self-balancing multi-way search tree whose nodes store many sorted keys per disk page, keeping tree height tiny for database indexes and filesystems.",
          "links": [
            {
              "href": "wiki:B-tree"
            }
          ]
        },
        "binary search tree": {
          "text": "A binary tree where every node's left subtree holds smaller keys and its right subtree holds larger keys, supporting O(log n) lookup when balanced and degrading to O(n) if skewed.",
          "links": [
            {
              "href": "wiki:Binary search tree"
            }
          ]
        },
        "red-black tree": {
          "text": "A self-balancing binary search tree using node color invariants and rotations to bound height to O(log n) with low rebalancing cost on frequent insertions and deletions.",
          "links": [
            {
              "href": "wiki:Red–black tree"
            }
          ]
        },
        "trie": {
          "text": "A prefix tree storing strings along root-to-node edge characters so shared prefixes are stored once and lookup scales with word length rather than dictionary size.",
          "links": [
            {
              "href": "wiki:Trie"
            }
          ]
        }
      },
      "info": {
        "text": "Branching key-retrieval trees, including self-balancing binary and multi-way trees plus string prefix tries.",
        "links": [
          {
            "href": "wiki:Search tree"
          }
        ]
      }
    },
    {
      "id": "heaps-and-priorities",
      "name": "Heaps and priority queues",
      "color": "blue",
      "fact": "Heaps abandon total left-to-right sorting in favor of a weaker ancestor-over-descendant rule on a complete binary tree, trading away fast arbitrary search to keep the highest-priority element pinned at the root in O(1) peek and O(log n) update time.",
      "terms": [
        "binary heap",
        "priority queue",
        "heapify",
        "heapsort"
      ],
      "seeds": [
        "binary heap",
        "priority queue"
      ],
      "termInfo": {
        "binary heap": {
          "text": "A complete binary tree satisfying the min- or max-heap ordering rule, stored compactly in a flat array where children of index i live at 2i+1 and 2i+2.",
          "links": [
            {
              "href": "wiki:Binary heap"
            }
          ]
        },
        "heapify": {
          "text": "Sifting elements up or down to restore the heap invariant; running bottom-up heapify over an unsorted array constructs a valid heap in O(n) linear time.",
          "links": [
            {
              "href": "wiki:Binary heap"
            }
          ]
        },
        "heapsort": {
          "text": "An in-place O(n log n) comparison sort that builds a binary heap and repeatedly extracts the root extremum into the sorted suffix of the array.",
          "links": [
            {
              "href": "wiki:Heapsort"
            }
          ]
        },
        "priority queue": {
          "text": "An abstract data type that always removes the element with highest or lowest priority regardless of arrival order, canonically implemented with a binary heap.",
          "links": [
            {
              "href": "wiki:Priority queue"
            }
          ]
        }
      },
      "info": {
        "text": "Weakly ordered complete trees and operations designed for priority extraction rather than full sorted search.",
        "links": [
          {
            "href": "wiki:Heap (data structure)"
          }
        ]
      }
    },
    {
      "id": "graph-representations",
      "name": "Graph models and representations",
      "color": "amber",
      "fact": "Graphs model arbitrary networks of vertices and edges — directed or undirected, weighted or unweighted, cyclic or acyclic — and choosing between adjacency lists, adjacency matrices, and edge lists trades O(1) edge checks against O(V + E) memory on sparse networks.",
      "terms": [
        "adjacency list",
        "adjacency matrix",
        "directed acyclic graph",
        "weighted graph",
        "edge list",
        "bipartite graph"
      ],
      "seeds": [
        "adjacency list",
        "adjacency matrix"
      ],
      "termInfo": {
        "adjacency list": {
          "text": "Stores each vertex's outgoing neighbors in a list or set, taking O(V + E) space and performing best on sparse graphs where most vertex pairs have no edge.",
          "links": [
            {
              "href": "wiki:Adjacency list"
            }
          ]
        },
        "adjacency matrix": {
          "text": "Stores a V × V grid recording edge presence or weight between every pair of vertices, giving O(1) edge queries at O(V²) space cost.",
          "links": [
            {
              "href": "wiki:Adjacency matrix"
            }
          ]
        },
        "bipartite graph": {
          "text": "A graph whose vertices split into two disjoint groups such that every edge crosses between groups, modeling matching, scheduling, and assignment problems.",
          "links": [
            {
              "href": "wiki:Bipartite graph"
            }
          ]
        },
        "directed acyclic graph": {
          "text": "A directed graph containing no directed cycles, representing prerequisite chains, build systems, and version histories.",
          "links": [
            {
              "href": "wiki:Directed acyclic graph"
            }
          ]
        },
        "edge list": {
          "text": "A flat collection of (u, v, weight) edge tuples with no per-vertex index, suited to algorithms that sort or relax all edges globally.",
          "links": [
            {
              "href": "wiki:Edge list"
            }
          ]
        },
        "weighted graph": {
          "text": "A graph whose edges carry numerical costs, distances, or capacities, turning connectivity questions into minimum-cost optimization problems.",
          "links": [
            {
              "href": "wiki:Graph (discrete mathematics)"
            }
          ]
        }
      },
      "info": {
        "text": "Structural classes of graphs and the in-memory layouts used to store their vertices, edges, and weights.",
        "links": [
          {
            "href": "wiki:Graph (abstract data type)"
          }
        ]
      }
    },
    {
      "id": "graph-algorithms",
      "name": "Graph traversal and pathfinding",
      "color": "magenta",
      "fact": "Graph algorithms systematically explore vertices and edges without getting trapped in cycles — expanding by layers in BFS, plunging by branches in DFS, linearizing dependencies with topological sort, or relaxing weighted edges to compute shortest paths.",
      "terms": [
        "breadth-first search",
        "depth-first search",
        "topological sort",
        "Dijkstra's algorithm",
        "Bellman-Ford algorithm"
      ],
      "seeds": [
        "breadth-first search",
        "depth-first search"
      ],
      "termInfo": {
        "Bellman-Ford algorithm": {
          "text": "Single-source shortest-path algorithm that relaxes every edge up to V − 1 times, handling negative edge weights and reporting unreachable negative-weight cycles.",
          "links": [
            {
              "href": "wiki:Bellman–Ford algorithm"
            }
          ]
        },
        "Dijkstra's algorithm": {
          "text": "Single-source shortest-path algorithm for non-negative edge weights that greedily settles the closest unsettled vertex from a priority queue.",
          "links": [
            {
              "href": "wiki:Dijkstra's algorithm"
            }
          ]
        },
        "breadth-first search": {
          "text": "Layer-by-layer graph traversal backed by a FIFO queue, finding shortest paths by hop count in unweighted graphs.",
          "links": [
            {
              "href": "wiki:Breadth-first search"
            }
          ]
        },
        "depth-first search": {
          "text": "Branch-by-branch exploration backed by a stack or recursion, diving deep before backtracking to detect cycles, find connected components, or build topological orders.",
          "links": [
            {
              "href": "wiki:Depth-first search"
            }
          ]
        },
        "topological sort": {
          "text": "Produces a linear ordering of a directed acyclic graph's vertices so every directed edge u → v places prerequisite u before v.",
          "links": [
            {
              "href": "wiki:Topological sorting"
            }
          ]
        }
      },
      "info": {
        "text": "Algorithms for exploring arbitrary graph topologies, ordering prerequisite dependencies, and finding shortest weighted paths.",
        "links": [
          {
            "href": "wiki:Graph traversal"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "treap",
      "term": "treap",
      "clusters": [
        0,
        1
      ],
      "fact": "A treap fuses both tree invariants into one structure: its nodes obey the binary search tree rule on their keys and the binary heap rule on randomly assigned priorities, yielding expected O(log n) height without deterministic balancing rotations.",
      "info": {
        "text": "A randomized tree combining binary search tree ordering on keys with binary heap ordering on priorities.",
        "links": [
          {
            "href": "wiki:Treap"
          }
        ]
      },
      "idealTerms": [
        "binary search tree",
        "binary heap"
      ],
      "direction": {
        "kind": "inward"
      }
    },
    {
      "id": "best-first-search",
      "term": "best-first search",
      "clusters": [
        1,
        3
      ],
      "fact": "Replacing a FIFO queue or LIFO stack with a priority queue turns blind graph traversal into best-first search: algorithms like Dijkstra's repeatedly pop the lowest-cost frontier vertex from a binary heap rather than exploring purely by hop layer or branch depth.",
      "info": {
        "text": "Graph exploration that orders its frontier with a priority queue, always expanding the most promising vertex next.",
        "links": [
          {
            "href": "wiki:Best-first search"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "priority queue",
        "Dijkstra's algorithm"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "cycle",
      "term": "cycle",
      "clusters": [
        2,
        3
      ],
      "fact": "Whether a graph contains cycles dictates what graph algorithms can guarantee: cycles require visited tracking to stop traversals from looping forever, rule out topological sorting (which exists only on directed acyclic graphs), and — when edge weights sum below zero — make shortest paths undefined unless detected by Bellman-Ford.",
      "info": {
        "text": "A closed path of edges returning to its starting vertex — the structural feature that distinguishes general graphs from trees and DAGs.",
        "links": [
          {
            "href": "wiki:Cycle (graph theory)"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "directed acyclic graph",
        "topological sort"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "self-balancing-bsts",
      "prompt": "An unbalanced binary search tree can skew into a linear chain. Which two self-balancing binary search trees prevent that skew through deterministic rotations — one keeping subtree heights within 1, and one using color invariants to reduce update rotations?",
      "explanation": "AVL trees enforce strict height balance (left and right subtree heights differ by at most 1), whereas red-black trees maintain looser color invariants that bound height to O(log n) with fewer update rotations. A B-tree is multi-way rather than binary, a trie branches on string prefixes, and a treap balances via randomized priorities rather than deterministic rotations.",
      "targets": [
        "AVL tree",
        "red-black tree"
      ],
      "reasons": {
        "AVL tree": "Maintains strict height balance (difference at most 1) via rotations for shallower lookups.",
        "red-black tree": "Uses node color invariants and rotations to guarantee O(log n) height with lower update overhead."
      }
    },
    {
      "id": "weighted-shortest-paths",
      "prompt": "Two single-source shortest-path algorithms diverge over negative edge weights. Select the algorithm that requires non-negative weights and the algorithm that relaxes all edges repeatedly to handle negative weights and detect negative cycles.",
      "explanation": "Dijkstra's algorithm settles the closest vertex greedily and requires non-negative edge weights; Bellman-Ford relaxes all edges up to V − 1 times, handling negative weights and flagging negative-weight cycles. Breadth-first search handles unweighted hop counts only, and best-first search is a general frontier strategy rather than one of these two named weighted shortest-path algorithms.",
      "targets": [
        "Dijkstra's algorithm",
        "Bellman-Ford algorithm"
      ],
      "reasons": {
        "Bellman-Ford algorithm": "Relaxes every edge up to V − 1 times to support negative edge weights and detect negative cycles.",
        "Dijkstra's algorithm": "Greedily locks in the closest unsettled vertex, requiring all edge weights to be non-negative."
      }
    },
    {
      "id": "graph-storage-tradeoff",
      "prompt": "Which two graph representations trade space against instant edge-existence checks — one storing only existing neighbors in O(V + E) space for sparse graphs, and one storing a V × V table for O(1) edge queries at O(V²) space?",
      "explanation": "An adjacency list stores only each vertex's existing neighbors in O(V + E) space, making it compact on sparse graphs; an adjacency matrix stores a V × V grid giving O(1) edge checks at O(V²) space cost. An edge list stores flat edge tuples without per-vertex neighbor lists or O(1) edge-pair indexing.",
      "targets": [
        "adjacency list",
        "adjacency matrix"
      ],
      "reasons": {
        "adjacency list": "Stores each vertex's neighbors in O(V + E) space, avoiding empty cells on sparse graphs.",
        "adjacency matrix": "Uses a V × V grid for O(1) edge existence checks at O(V²) memory cost."
      }
    },
    {
      "id": "priority-driven-search",
      "prompt": "Dijkstra's algorithm always expands the closest unsettled vertex next rather than strictly by hop layer or branch depth. Select the abstract data type that supplies the minimum-distance vertex on demand, the array-friendly tree that canonically implements it, and the bridge term naming this priority-ordered exploration pattern.",
      "explanation": "Dijkstra's algorithm retrieves the lowest-cost unsettled vertex via a priority queue, canonically implemented on a binary heap; best-first search is the bridge naming this priority-ordered frontier traversal strategy.",
      "targets": [
        "priority queue",
        "binary heap",
        "best-first search"
      ],
      "reasons": {
        "best-first search": "The bridge strategy that uses a priority-ordered frontier to expand the most promising vertex next.",
        "binary heap": "The complete array-backed tree that canonically implements O(log n) priority queue operations.",
        "priority queue": "The abstract data type that always extracts the highest- or lowest-priority frontier item."
      }
    },
    {
      "id": "cycles-and-dependency-order",
      "prompt": "A build system can only schedule every task after its prerequisites if no dependency loops back on itself. Select the graph class defined by having no directed loops, the algorithm that outputs a valid linear task order for it, and the bridge concept whose presence makes that ordering impossible.",
      "explanation": "A directed acyclic graph has no directed cycles; topological sort outputs a valid linear ordering of its vertices so prerequisites precede dependents; and a cycle is the bridge feature whose presence makes any topological ordering impossible.",
      "targets": [
        "directed acyclic graph",
        "topological sort",
        "cycle"
      ],
      "reasons": {
        "cycle": "The closed loop of directed edges that breaks prerequisite ordering and requires detection.",
        "directed acyclic graph": "The graph class defined by directed edges with no cycles.",
        "topological sort": "Produces a linear ordering of a DAG so every edge u → v places u before v."
      }
    },
    {
      "id": "hybrid-tree-heap-invariant",
      "prompt": "One tree enforces left-to-right key ordering for search, and another enforces parent-over-child priority ordering for root extraction. Select both base trees and the bridge structure that maintains both invariants simultaneously using random priorities.",
      "explanation": "A binary search tree enforces left-to-right key ordering for lookup, while a binary heap enforces parent-over-child priority ordering; a treap is the bridge data structure that satisfies both invariants simultaneously by assigning each key a random priority.",
      "targets": [
        "binary search tree",
        "binary heap",
        "treap"
      ],
      "reasons": {
        "binary heap": "Enforces the parent-over-child heap ordering invariant.",
        "binary search tree": "Enforces the left-to-right key ordering invariant for search.",
        "treap": "The bridge structure uniting BST key order with heap priority order on randomized priorities."
      }
    }
  ],
  "lensMode": "sequential",
  "preSolve": false,
  "relatedPuzzles": {
    "entries": [
      {
        "id": "algorithm-design-and-complexity",
        "reason": "Builds on Dijkstra's greedy vertex settling and Bellman-Ford's repeated relaxation to compare greedy choice, dynamic programming, divide-and-conquer, and asymptotic complexity classes."
      },
      {
        "id": "linear-and-associative-structures",
        "reason": "Returns to the linear foundations underneath these structures — the contiguous arrays backing binary heaps and the queues and stacks driving BFS and DFS."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Branching and Connecting: Search Trees, Priority Heaps, and Graph Navigation",
    "summary": "How search trees, priority heaps, and general graphs trade ordering strength against access speed — and how graph representations and traversal frontiers navigate networks and shortest paths.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Linear arrays and hash tables answer flat lookups quickly, but real data often branches hierarchically or forms webs of connections. Moving from flat sequences to trees, heaps, and graphs is a story about choosing *how much* order and structure to pay for — strict sorted order for fast range queries, weak partial order for instant priority access, or unrestricted topology for general networks.\r\n\r\n## Search trees and the price of balance\r\n\r\nA **binary search tree** (BST) keeps keys searchable in sorted order by placing smaller values to the left of each node and larger values to the right. Each comparison eliminates an entire subtree, so lookup takes O(log n) steps — *if* the tree stays roughly balanced. Inserting already-sorted keys into a plain BST degenerates it into a spindly one-sided chain of height O(n).\r\n\r\nSelf-balancing search trees defend logarithmic height automatically. An **AVL tree** enforces strict balance — left and right subtree heights at every node may differ by at most 1 — keeping lookups as shallow as possible at the cost of more rotations during writes. A **red-black tree** relaxes balance through node-color invariants, bounding height within a small constant factor of optimal while performing fewer rotations on heavy updates. For disk-backed indexes and filesystems, a **B-tree** widens each node to hold many sorted keys per page, keeping height tiny so almost no disk seeks are needed. When keys are strings rather than numbers, a **trie** (prefix tree) branches character by character along edges, sharing common prefixes so lookup scales with word length rather than the number of stored entries.\r\n\r\n## Heaps: deliberately weaker order for faster priorities\r\n\r\nA **priority queue** does not need arbitrary key lookup or sorted range scans; it only needs to insert items and always pull out the single highest- or lowest-priority entry next. A **binary heap** serves that contract by enforcing just two rules: every parent dominates its children (the heap condition), and the tree is complete (every level filled left to right except possibly the rightmost end of the bottom row). Because the tree is complete, a binary heap needs no child pointers at all — it lives directly inside a contiguous array with children of index `i` at `2i + 1` and `2i + 2`.\r\n\r\nJay Wengrow highlights why that weaker ordering is a deliberate design tradeoff rather than a flaw:\r\n\r\n<!-- quote 973 -->\r\n> While heaps have some order, as descendants cannot be greater than their ancestors, this isn’t enough order to make heaps worth searching through.\r\n\r\n— Jay Wengrow, *A Common-Sense Guide to Data Structures and Algorithms in Python, Volume 1*, ch. 16\r\n\r\nGiving up arbitrary search buys O(1) access to the extremum at the root, O(log n) insertion and extraction, O(n) bottom-up construction via **heapify**, and in-place O(n log n) **heapsort**. And the two tree invariants can even be fused: a **treap** pairs BST ordering on keys with heap ordering on randomly chosen priorities, achieving expected O(log n) height without deterministic rotations.\r\n\r\n## Representing arbitrary graphs\r\n\r\nA **graph** drops the tree's single-parent, no-loop restriction: any vertex can connect to any other. Real networks come in distinct structural families — **weighted graphs** attach numerical costs to edges, **directed acyclic graphs** (DAGs) enforce one-way prerequisite chains with no loops, and **bipartite graphs** split vertices into two disjoint sides with edges only crossing between them.\r\n\r\nHow you store a graph in memory depends on how dense its edges are:\r\n\r\n::: {.note .definition}\r\n**Graph storage layouts.** An **adjacency list** records each vertex's neighbors in O(V + E) space, making it the default for sparse networks (like road maps or social graphs). An **adjacency matrix** stores a V × V grid giving O(1) edge-existence queries at O(V²) space cost. An **edge list** holds bare `(u, v, weight)` tuples when an algorithm scans or sorts every edge globally.\r\n:::\r\n\r\n## Traversing networks, breaking cycles, and finding shortest paths\r\n\r\nBecause general graphs can contain **cycles** — closed loops returning to an earlier vertex — every graph traversal must track visited nodes so exploration terminates. **Breadth-first search** (BFS) places unvisited neighbors into a FIFO queue and explores layer by layer, automatically finding shortest paths by hop count in unweighted graphs (Imran Ahmad illustrates this directly on social-network degrees of separation). **Depth-first search** (DFS) uses a stack or recursion to plunge down one branch before backtracking, exposing cycles and connected components. On a DAG — where the absence of cycles guarantees valid prerequisite scheduling — **topological sort** orders vertices linearly so every dependency appears before what depends on it.\r\n\r\n::: {.note .insight}\r\nSwapping the frontier container changes what a graph search computes. A FIFO queue yields breadth-first layers; a LIFO stack yields depth-first branches; a priority queue yields **best-first search**, always expanding the lowest-cost frontier vertex next.\r\n:::\r\n\r\nWeighted shortest paths turn on one decisive boundary: whether edge weights can be negative. **Dijkstra's algorithm** uses best-first search with a priority queue to lock in shortest distances greedily, which is fast and exact whenever all edge weights are non-negative. When negative edge weights can appear, **Bellman-Ford** abandons greedy locking and relaxes every edge up to `V - 1` times — slower, but capable of handling negative weights and detecting negative-weight cycles where no finite shortest path exists."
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
      "puzzleId": "trees-heaps-and-graphs",
      "puzzleRevision": "fnv1a32:e0f569a8",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:binary search tree": {
          "x": 581.65,
          "y": 153.92
        },
        "term:red-black tree": {
          "x": 338.48,
          "y": 136.56
        },
        "term:AVL tree": {
          "x": 372.81,
          "y": 22
        },
        "term:B-tree": {
          "x": 697.11,
          "y": 22
        },
        "term:trie": {
          "x": 689.4,
          "y": 102.07
        },
        "term:binary heap": {
          "x": 844.39,
          "y": 225.13
        },
        "term:priority queue": {
          "x": 778.63,
          "y": 412.74
        },
        "term:heapify": {
          "x": 1014.73,
          "y": 234.9
        },
        "term:heapsort": {
          "x": 992.3,
          "y": 432.18
        },
        "term:adjacency list": {
          "x": 964.61,
          "y": 535.18
        },
        "term:adjacency matrix": {
          "x": 941.91,
          "y": 655.41
        },
        "term:directed acyclic graph": {
          "x": 496.82,
          "y": 552.6
        },
        "term:weighted graph": {
          "x": 799.27,
          "y": 688
        },
        "term:edge list": {
          "x": 675.29,
          "y": 688
        },
        "term:bipartite graph": {
          "x": 527.87,
          "y": 658.22
        },
        "term:breadth-first search": {
          "x": 118.78,
          "y": 504.6
        },
        "term:depth-first search": {
          "x": 80.52,
          "y": 347.22
        },
        "term:topological sort": {
          "x": 274.72,
          "y": 552.49
        },
        "term:Dijkstra's algorithm": {
          "x": 415.55,
          "y": 225.59
        },
        "term:Bellman-Ford algorithm": {
          "x": 145.95,
          "y": 171.69
        },
        "term:treap": {
          "x": 682.45,
          "y": 266.69
        },
        "term:best-first search": {
          "x": 553.48,
          "y": 373.9
        },
        "term:cycle": {
          "x": 438.63,
          "y": 447.47
        },
        "cluster:0": {
          "x": 519.77,
          "y": 48.46
        },
        "cluster:1": {
          "x": 921.24,
          "y": 331.07
        },
        "cluster:2": {
          "x": 743.86,
          "y": 516.87
        },
        "cluster:3": {
          "x": 286.62,
          "y": 339.32
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-12T14:31:00.716Z"
    },
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "trees-heaps-and-graphs",
      "puzzleRevision": "fnv1a32:e0f569a8",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:binary search tree": {
          "x": 367.44,
          "y": 494.87,
          "pinned": true
        },
        "term:red-black tree": {
          "x": 353.18,
          "y": 602.71,
          "pinned": true
        },
        "term:AVL tree": {
          "x": 429.59,
          "y": 409.56,
          "pinned": true
        },
        "term:B-tree": {
          "x": 500.76,
          "y": 571.32,
          "pinned": true
        },
        "term:trie": {
          "x": 193.82,
          "y": 571.33,
          "pinned": true
        },
        "term:binary heap": {
          "x": 135.64,
          "y": 370.43,
          "pinned": true
        },
        "term:priority queue": {
          "x": 256.23,
          "y": 289.53,
          "pinned": false
        },
        "term:heapify": {
          "x": 64.9,
          "y": 314,
          "pinned": false
        },
        "term:heapsort": {
          "x": 142.89,
          "y": 259.34,
          "pinned": false
        },
        "term:adjacency list": {
          "x": 875.11,
          "y": 584.34,
          "pinned": false
        },
        "term:adjacency matrix": {
          "x": 965.82,
          "y": 474.44,
          "pinned": false
        },
        "term:directed acyclic graph": {
          "x": 801.56,
          "y": 440.67,
          "pinned": false
        },
        "term:weighted graph": {
          "x": 739.01,
          "y": 589.45,
          "pinned": false
        },
        "term:edge list": {
          "x": 810.8,
          "y": 686.18,
          "pinned": false
        },
        "term:bipartite graph": {
          "x": 1011.53,
          "y": 612.73,
          "pinned": false
        },
        "term:breadth-first search": {
          "x": 559.18,
          "y": 259.77,
          "pinned": false
        },
        "term:depth-first search": {
          "x": 603.17,
          "y": 366.11,
          "pinned": true
        },
        "term:topological sort": {
          "x": 747.47,
          "y": 246.82,
          "pinned": true
        },
        "term:Dijkstra's algorithm": {
          "x": 497.44,
          "y": 97.1,
          "pinned": false
        },
        "term:Bellman-Ford algorithm": {
          "x": 675.94,
          "y": 122.39,
          "pinned": false
        },
        "term:treap": {
          "x": 276.8,
          "y": 399.13,
          "pinned": true
        },
        "term:best-first search": {
          "x": 379.32,
          "y": 211.67,
          "pinned": false
        },
        "term:cycle": {
          "x": 829.8,
          "y": 310.65,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3597.63,
        "score": 3597.628017533249
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-12T14:32:47.516Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "trees-heaps-and-graphs",
      "puzzleRevision": "fnv1a32:e0f569a8",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 916.68,
          "y": 376.9,
          "pinned": true
        },
        "cluster:1": {
          "x": 562.91,
          "y": 563.39,
          "pinned": true
        },
        "cluster:2": {
          "x": 620.49,
          "y": 212.25,
          "pinned": true
        },
        "cluster:3": {
          "x": 193.25,
          "y": 388.81,
          "pinned": true
        }
      },
      "bridges": {
        "term:treap": {
          "x": 716.96,
          "y": 439.87,
          "pinned": false
        },
        "term:best-first search": {
          "x": 448.12,
          "y": 420.45,
          "pinned": true
        },
        "term:cycle": {
          "x": 363.14,
          "y": 238.09,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "binary search tree",
          "red-black tree",
          "AVL tree",
          "B-tree",
          "trie"
        ],
        "cluster:1": [
          "binary heap",
          "priority queue",
          "heapify",
          "heapsort"
        ],
        "cluster:2": [
          "adjacency list",
          "adjacency matrix",
          "directed acyclic graph",
          "weighted graph",
          "edge list",
          "bipartite graph"
        ],
        "cluster:3": [
          "breadth-first search",
          "depth-first search",
          "topological sort",
          "Dijkstra's algorithm",
          "Bellman-Ford algorithm"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "trie",
          "AVL tree",
          "binary search tree",
          "red-black tree",
          "B-tree"
        ],
        "cluster:1": [
          "heapsort",
          "binary heap",
          "priority queue",
          "heapify"
        ],
        "cluster:2": [
          "weighted graph",
          "bipartite graph",
          "directed acyclic graph",
          "adjacency matrix",
          "adjacency list",
          "edge list"
        ],
        "cluster:3": [
          "topological sort",
          "Dijkstra's algorithm",
          "Bellman-Ford algorithm",
          "breadth-first search",
          "depth-first search"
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
        "totalLength": 952.3767804715037
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-12T14:33:32.689Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-12-12T14:33:40.129Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
