// Generated from content/puzzles/linear-and-associative-structures.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "linear-and-associative-structures",
  "title": "Where Data Lives — Linear and Associative Data Structures",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "algorithms-data-structures"
  },
  "info": {
    "text": "How values are arranged in memory — side by side in contiguous blocks, chained by pointers, gated at their ends, or indexed by hash functions — determines which operations take one step and which trigger a full scan.",
    "links": [
      {
        "href": "wiki:Data structure"
      }
    ],
    "citations": [
      {
        "title": "A Common-Sense Guide to Data Structures and Algorithms in Python, Volume 1",
        "author": "Wengrow, Jay",
        "publisher": "The Pragmatic Bookshelf, LLC",
        "year": "2025",
        "pages": "ch. 8"
      },
      {
        "title": "A Common-Sense Guide to Data Structures and Algorithms in Python, Volume 2",
        "author": "Wengrow, Jay",
        "publisher": "The Pragmatic Bookshelf, LLC",
        "year": "2025",
        "pages": "ch. 4"
      },
      {
        "title": "C++ High Performance",
        "author": "Andrist, Björn and Viktor Sehr",
        "year": "2020",
        "pages": "102–107"
      },
      {
        "title": "C# Data Structures and Algorithms",
        "author": "Jamro, Marcin",
        "year": "2024",
        "pages": "163"
      }
    ]
  },
  "clusters": [
    {
      "id": "contiguous-arrays",
      "name": "Contiguous indexed arrays",
      "color": "teal",
      "fact": "Every contiguous array lays its elements side by side in one uninterrupted block of memory, so any slot's address is a single base-plus-offset calculation — delivering instant O(1) indexing and strong cache performance at the cost of shifting on middle edits or copying on growth.",
      "terms": [
        "static array",
        "dynamic array",
        "row-major layout",
        "bit array",
        "slice"
      ],
      "seeds": [
        "static array",
        "dynamic array"
      ],
      "termInfo": {
        "bit array": {
          "text": "A compact contiguous buffer that packs boolean flags into individual bits of machine words rather than one byte per value, supporting fast bitwise set operations.",
          "links": [
            {
              "href": "wiki:Bit array"
            }
          ]
        },
        "dynamic array": {
          "text": "A resizable contiguous array (such as C++ std::vector or Python list) that tracks separate size and capacity, doubling its backing buffer when full to keep appends O(1) amortized.",
          "links": [
            {
              "href": "wiki:Dynamic array"
            }
          ]
        },
        "row-major layout": {
          "text": "Flattening a multidimensional matrix row by row into 1D contiguous memory so inner-loop row scans walk consecutive addresses with stride 1.",
          "links": [
            {
              "href": "wiki:Row- and column-major order"
            }
          ]
        },
        "slice": {
          "text": "A lightweight non-owning view (pointer plus length) over a contiguous subrange of an existing array, avoiding copies when passing sub-sequences to functions.",
          "links": [
            {
              "href": "wiki:Array slicing"
            }
          ]
        },
        "static array": {
          "text": "A fixed-capacity contiguous block allocated once with known length, offering O(1) indexed access and zero reallocation overhead.",
          "links": [
            {
              "href": "wiki:Array (data structure)"
            }
          ]
        }
      },
      "info": {
        "text": "Structures and layouts built on a single uninterrupted block of memory where integer offset arithmetic gives O(1) random access.",
        "links": [
          {
            "href": "wiki:Array (data structure)"
          }
        ]
      }
    },
    {
      "id": "linked-structures",
      "name": "Pointer-linked structures",
      "color": "blue",
      "fact": "Pointer-linked structures allocate each node independently and connect neighbors through explicit memory references, trading away O(1) indexed access and cache contiguity for O(1) local insertion and removal once a node's position is in hand.",
      "terms": [
        "singly linked list",
        "doubly linked list",
        "circular linked list",
        "sentinel node",
        "skip list"
      ],
      "seeds": [
        "singly linked list",
        "doubly linked list"
      ],
      "termInfo": {
        "circular linked list": {
          "text": "A linked chain whose tail points back to its head instead of null, allowing traversal to wrap around endlessly from any starting node.",
          "links": [
            {
              "href": "wiki:Linked list"
            }
          ]
        },
        "doubly linked list": {
          "text": "A chain of nodes carrying both next and previous pointers, supporting two-way traversal and O(1) removal of a known node without scanning for its predecessor.",
          "links": [
            {
              "href": "wiki:Doubly linked list"
            }
          ]
        },
        "sentinel node": "A permanent dummy header or trailer node anchored at the ends of a linked list to eliminate special-case null-pointer branches during insertion and deletion.",
        "singly linked list": {
          "text": "A one-way chain of nodes in which each node holds data and a single next pointer; head insertion is O(1), while finding a predecessor requires traversing from the front.",
          "links": [
            {
              "href": "wiki:Linked list"
            }
          ]
        },
        "skip list": {
          "text": "A probabilistic hierarchy of forward-linked express lanes layered above a sorted linked list, achieving expected O(log n) search and insertion without strict tree rotations.",
          "links": [
            {
              "href": "wiki:Skip list"
            }
          ]
        }
      },
      "info": {
        "text": "Node-based sequences joined by explicit pointers rather than adjacent memory addresses.",
        "links": [
          {
            "href": "wiki:Linked list"
          }
        ]
      }
    },
    {
      "id": "stacks-and-queues",
      "name": "Order-restricted sequences",
      "color": "amber",
      "fact": "Order-restricted sequences deliberately forbid arbitrary middle indexing and permit updates only at designated ends — turning LIFO, FIFO, or double-ended access rules into clean semantic contracts for function call frames, task queues, and sliding windows.",
      "terms": [
        "stack",
        "queue",
        "deque"
      ],
      "seeds": [
        "stack",
        "queue"
      ],
      "termInfo": {
        "deque": {
          "text": "A double-ended queue supporting O(1) insertion and removal at both front and back, subsuming stack and queue behavior in a single interface.",
          "links": [
            {
              "href": "wiki:Double-ended queue"
            }
          ]
        },
        "queue": {
          "text": "A first-in, first-out (FIFO) sequence where new items enqueue at the back and leave from the front, preserving arrival order for scheduling and breadth-first traversal.",
          "links": [
            {
              "href": "wiki:Queue (abstract data type)"
            }
          ]
        },
        "stack": {
          "text": "A last-in, first-out (LIFO) sequence where push and pop act solely at the top, modeling call frames, undo histories, and depth-first traversal.",
          "links": [
            {
              "href": "wiki:Stack (abstract data type)"
            }
          ]
        }
      },
      "info": {
        "text": "Positional abstract data types defined by restricting insertion and removal to one end, opposite ends, or both ends.",
        "links": [
          {
            "href": "wiki:Abstract data type"
          }
        ]
      }
    },
    {
      "id": "hash-tables",
      "name": "Hash tables and collision control",
      "color": "magenta",
      "fact": "Hash tables convert arbitrary keys into array indices through a deterministic hash function to achieve expected O(1) lookup — a promise that holds only when collision handling, load-factor monitoring, rehashing, and deletion markers prevent probe chains from collapsing toward O(n).",
      "terms": [
        "hash function",
        "separate chaining",
        "open addressing",
        "load factor",
        "rehashing",
        "tombstone"
      ],
      "seeds": [
        "hash function",
        "separate chaining"
      ],
      "termInfo": {
        "hash function": {
          "text": "A deterministic function mapping an arbitrary key into a fixed-range bucket index, designed to spread keys evenly across available slots.",
          "links": [
            {
              "href": "wiki:Hash function"
            }
          ]
        },
        "load factor": {
          "text": "The ratio of stored entries to total bucket slots (commonly kept near 0.7), governing collision frequency and signaling when the table must grow.",
          "links": [
            {
              "href": "wiki:Hash table"
            }
          ]
        },
        "open addressing": {
          "text": "Collision resolution that stores every entry directly in the primary bucket array, probing alternate slots (linearly, quadratically, or by double hashing) until an open cell is found.",
          "links": [
            {
              "href": "wiki:Open addressing"
            }
          ]
        },
        "rehashing": {
          "text": "Allocating a larger bucket array when load factor crosses its threshold and recomputing every key's bucket index to restore low collision rates.",
          "links": [
            {
              "href": "wiki:Hash table"
            }
          ]
        },
        "separate chaining": {
          "text": "Collision resolution in which each bucket holds a secondary collection (such as a linked list or small array) storing all key-value pairs that hashed to that index.",
          "links": [
            {
              "href": "wiki:Hash table"
            }
          ]
        },
        "tombstone": {
          "text": "A special deleted-slot marker left behind in an open-addressed table so later searches do not halt early before reaching colliding keys further down a probe chain.",
          "links": [
            {
              "href": "wiki:Open addressing"
            }
          ]
        }
      },
      "info": {
        "text": "Associative key-value tables backed by bucket arrays, together with the collision and resizing mechanisms that defend expected O(1) access.",
        "links": [
          {
            "href": "wiki:Hash table"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "spatial-locality",
      "term": "spatial locality",
      "clusters": [
        0,
        1
      ],
      "fact": "Contiguous arrays place neighboring elements at consecutive memory addresses so CPU cache lines prefetch ahead cleanly, whereas pointer-linked nodes sit scattered across the heap and trigger cache misses as traversal chases pointers — even when both structures count an individual step as O(1).",
      "info": {
        "text": "The tendency of a program to access memory addresses close to recently accessed ones, rewarded heavily by CPU caches and hardware prefetchers.",
        "links": [
          {
            "href": "wiki:Locality of reference"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "row-major layout",
        null
      ]
    },
    {
      "id": "ring-buffer",
      "term": "ring buffer",
      "clusters": [
        0,
        2
      ],
      "fact": "A naive queue backed by an array forces O(n) shifting whenever the front element leaves. Wrapping head and tail indices modulo a fixed array's capacity turns contiguous storage directly into a bounded O(1) FIFO queue with no element shifting.",
      "info": {
        "text": "A fixed-capacity contiguous array whose head and tail indices wrap around modulo its length to form a circular FIFO queue.",
        "links": [
          {
            "href": "wiki:Circular buffer"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "static array",
        "queue"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "amortized-cost",
      "term": "amortized cost",
      "clusters": [
        0,
        3
      ],
      "fact": "Both dynamic arrays and hash tables live inside contiguous backing buffers that occasionally fill up and require an O(n) allocation and copy. Growing capacity geometrically spreads that rare copy across enough O(1) operations that the amortized cost per insertion stays constant.",
      "info": {
        "text": "Averaging the cost of occasional expensive operations across a long sequence of cheap ones to bound the true per-operation cost.",
        "links": [
          {
            "href": "wiki:Amortized analysis"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "dynamic array",
        "rehashing"
      ]
    },
    {
      "id": "lru-cache",
      "term": "LRU cache",
      "clusters": [
        1,
        3
      ],
      "fact": "An eviction cache needs two guarantees that neither structure offers alone: O(1) key lookup from a hash table and O(1) recency reordering and tail eviction from a doubly linked list. Storing linked-list node references as the hash table's values combines both structures into one O(1) cache.",
      "info": {
        "text": "A Least Recently Used cache combining a hash table for O(1) key lookup with a doubly linked list for O(1) recency promotion and tail eviction.",
        "links": [
          {
            "href": "wiki:Cache replacement policies"
          }
        ]
      },
      "idealTerms": [
        "doubly linked list",
        null
      ],
      "direction": {
        "kind": "inward"
      }
    }
  ],
  "lenses": [
    {
      "id": "collision-strategies",
      "prompt": "When two distinct keys map to the same bucket index, which two strategies resolve the collision — one by storing colliding entries in a secondary bucket collection, and one by probing for another open slot inside the primary array?",
      "explanation": "Separate chaining puts colliding key-value pairs into a secondary collection attached to the bucket, whereas open addressing keeps all entries inside the primary array and probes subsequent slots. A hash function produces the initial index, load factor measures table fullness, rehashing expands the array, and a tombstone preserves probe sequences after deletion rather than resolving an insertion collision itself.",
      "targets": [
        "separate chaining",
        "open addressing"
      ],
      "reasons": {
        "open addressing": "Keeps all entries inside the primary array and probes alternate slots when a bucket is occupied.",
        "separate chaining": "Attaches a secondary collection (such as a list or subarray) to each bucket to hold colliding entries."
      }
    },
    {
      "id": "hash-table-safeguards",
      "prompt": "Which two hash-table concepts protect lookup speed and correctness as entries are inserted and deleted — one measuring how full the table is before expansion, and one marking deleted slots so open-addressing probes do not stop early?",
      "explanation": "Load factor is the ratio of stored entries to available buckets that signals when collision chains are growing too long; a tombstone is the deleted-slot marker in open addressing that stops lookup probes from terminating early on a freed cell. Rehashing is the resize operation triggered by a high load factor, not the metric or deletion marker.",
      "targets": [
        "load factor",
        "tombstone"
      ],
      "reasons": {
        "load factor": "Measures the ratio of entries to buckets to signal when resizing is needed.",
        "tombstone": "Marks a deleted slot in open addressing so probe chains for later colliding keys stay intact."
      }
    },
    {
      "id": "amortized-growth-synthesis",
      "prompt": "Which contiguous structure grows by allocating a larger buffer and copying elements, which hash-table operation does the same when the table grows too full, and which bridge concept averages those rare O(n) copies into O(1) per insertion?",
      "explanation": "A dynamic array doubles its backing buffer when size hits capacity; rehashing expands a hash table's bucket array and redistributes keys when load factor crosses its threshold. Amortized cost is the shared analytical bridge showing why spreading rare O(n) copies across O(n) cheap updates keeps average insertion O(1).",
      "targets": [
        "dynamic array",
        "rehashing",
        "amortized cost"
      ],
      "reasons": {
        "amortized cost": "The cross-cutting analysis that spreads rare O(n) reallocations across many O(1) operations.",
        "dynamic array": "Grows its contiguous buffer geometrically and copies elements when capacity fills.",
        "rehashing": "Allocates a larger bucket array and re-maps keys when load factor crosses its threshold."
      }
    },
    {
      "id": "lru-cache-composition",
      "prompt": "An eviction cache needs both O(1) lookup by key and O(1) removal of a known item from the middle or tail. Select the linked structure that unlinks a known node in O(1) without scanning from the head, and the bridge structure that pairs it with a hash table.",
      "explanation": "Unlinking an arbitrary cached entry in O(1) time requires both next and previous pointers — something a doubly linked list provides and a singly linked list lacks. An LRU cache bridges that doubly linked list with a hash table storing pointers to its nodes, yielding O(1) lookup, promotion, and tail eviction together.",
      "targets": [
        "doubly linked list",
        "LRU cache"
      ],
      "reasons": {
        "LRU cache": "Combines a hash table and doubly linked list to deliver O(1) lookup, recency promotion, and eviction.",
        "doubly linked list": "Carries both next and previous pointers so any known node can be unlinked in O(1) time."
      }
    },
    {
      "id": "cache-layout-synthesis",
      "prompt": "Two nodes explain why scanning a 2D array in one loop order can run twenty times faster than the other despite identical step counts: select the memory-ordering convention that aligns row scans with consecutive addresses, and the bridge concept naming the cache-friendly property it exploits.",
      "explanation": "Flattening a 2D grid in row-major layout places elements of the same row at consecutive memory addresses so inner-loop row scans stride by 1; spatial locality is the bridge property naming the CPU cache advantage contiguous layouts hold over pointer-chasing linked nodes.",
      "targets": [
        "row-major layout",
        "spatial locality"
      ],
      "reasons": {
        "row-major layout": "Places elements of each row at consecutive addresses in 1D memory for stride-1 scanning.",
        "spatial locality": "The cache-line and prefetching advantage of accessing neighboring memory addresses rather than chasing scattered pointers."
      }
    }
  ],
  "lensMode": "sequential",
  "preSolve": false,
  "relatedPuzzles": {
    "entries": [
      {
        "id": "trees-heaps-and-graphs",
        "reason": "Moves from flat linear and hashed storage to branching hierarchies and arbitrary networks — where binary heaps live inside contiguous arrays and graph traversals rely directly on stacks and queues."
      },
      {
        "id": "algorithm-design-and-complexity",
        "reason": "Formalizes the cost tradeoffs seen here — resizing, probing, and pointer chasing — into asymptotic growth classes, design paradigms, and computational tractability."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Where Data Lives: Memory Layout, Access Discipline, and Hashing",
    "summary": "How contiguous arrays, pointer-linked lists, restricted-order queues and stacks, and hash tables organize data in memory — and the cache, collision, and amortization tradeoffs that govern their speed.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Every program stores collections of data, and the layout you choose decides what is fast and what is painfully slow before a single clever algorithm runs. This lesson introduces the four foundational ways linear and key-value data are organized — contiguous arrays, pointer-linked chains, order-restricted sequences, and hash tables — along with the hardware and analytical tradeoffs that bind them together.\r\n\r\n## Contiguous memory and why layout beats raw step counts\r\n\r\nComputer memory is a one-dimensional street of numbered addresses. A **static array** claims one unbroken block of fixed capacity, so locating slot `i` takes a single arithmetic calculation (`base + i * size`) in O(1) time. A **dynamic array** keeps that contiguous block while tracking separate size and capacity: when an append fills the buffer, it allocates a larger block and copies the elements over. Because capacity grows geometrically, those rare O(n) copies average out to O(1) per append. Contiguous memory also supports lightweight **slices** (a pointer and length borrowing a subrange without copying) and dense **bit arrays** (packing boolean flags into single bits rather than whole bytes).\r\n\r\nContiguity matters for hardware as well as indexing. Modern CPUs pull memory into fast L1/L2 caches in fixed-size cache lines and prefetch sequential accesses automatically. When a two-dimensional grid is stored in **row-major layout**, scanning row by row walks consecutive addresses with stride 1, enjoying strong **spatial locality**; scanning column by column jumps across memory on every step and triggers cache misses. Björn Andrist and Viktor Sehr demonstrate that merely flipping inner-loop indices on a matrix — without changing the asymptotic step count — can slow a loop by more than twentyfold (from ~40 ms to over 800 ms) due to cache thrashing.\r\n\r\n## Pointer-linked chains: cheap local edits, scattered memory\r\n\r\nWhen inserting or removing in the middle of an array, shifting all trailing elements costs O(n). **Pointer-linked structures** solve shifting by allocating each item in its own node and wiring neighbors with explicit references. A **singly linked list** carries one forward pointer per node, giving O(1) insertion at the head but requiring a walk from the front to find a node's predecessor. A **doubly linked list** adds a backward pointer so any known node can be unlinked in O(1) time. Variants adapt the same pointer idea: a **circular linked list** links the tail back to the head to cycle continuously, a **sentinel node** anchors dummy boundaries so insertion and deletion need no null-pointer special cases, and a **skip list** layers probabilistic express lanes above a sorted linked list for expected O(log n) search without tree rotations. The price of all pointer-based layouts is the flip side of spatial locality: chasing pointers across scattered heap allocations forfeits O(1) random indexing and frustrates CPU cache prefetchers.\r\n\r\n## Order-restricted sequences and circular wrap-around\r\n\r\nOften the cleanest guarantee is to restrict where edits can happen at all. A **stack** enforces last-in, first-out (LIFO) discipline — push and pop only at the top — matching nested function call frames and undo histories. A **queue** enforces first-in, first-out (FIFO) discipline — enqueue at the back, dequeue from the front — preserving arrival order for schedulers and buffers. A **deque** (double-ended queue) permits O(1) updates at both ends, subsuming both.\r\n\r\n::: {.sidebar .example}\r\nImplementing a queue directly in an ordinary array runs into an immediate snag: removing from index 0 leaves an empty slot that forces every remaining item to shift left in O(n) time. A **ring buffer** fixes this without abandoning contiguous memory by wrapping head and tail indices around modulo capacity, turning a fixed array directly into an O(1) bounded FIFO queue.\r\n:::\r\n\r\n## Hash tables: turning keys into addresses\r\n\r\nContiguous arrays give O(1) lookup by integer position; **hash tables** generalize that trick to arbitrary keys. A deterministic **hash function** maps each key to a bucket index in a backing array. The map works in one direction — key to location — which gives expected O(1) lookup, insertion, and deletion so long as keys spread evenly across buckets.\r\n\r\nCollisions are inevitable whenever two distinct keys hash to the same slot, and how a table handles them determines whether O(1) survives real workloads.\r\n\r\n::: {.note .definition}\r\n**Collision resolution.** **Separate chaining** lets each bucket point to a small secondary collection (such as a linked list or subarray) holding all entries that landed on that slot. **Open addressing** keeps every entry inside the primary bucket array itself, probing alternate slots until an empty cell appears — which in turn requires **tombstone** markers on deletion so later searches do not stop prematurely along a probe chain.\r\n:::\r\n\r\nIf collisions pile up, a hash table loses its entire advantage. Jay Wengrow states the worst case plainly:\r\n\r\n<!-- quote 971 -->\r\n> If somehow all of our data ended up within a single cell of our hash table, our hash table would be no better than an array. So, it actually turns out that the worst-case performance for a hash table lookup is O(N).\r\n\r\n— Jay Wengrow, *A Common-Sense Guide to Data Structures and Algorithms in Python, Volume 1*, ch. 8\r\n\r\nTo keep chains short without wasting memory, hash tables track their **load factor** (the ratio of stored entries to total buckets, commonly bounded near 0.7). When the load factor crosses its threshold, **rehashing** allocates a larger bucket array and redistributes every entry. Notice the exact same **amortized cost** bargain seen in dynamic arrays: occasional O(n) reallocations pay for sustained O(1) average insertions.\r\n\r\n::: {.note .insight}\r\nData structures compose to overcome one another's blind spots. An **LRU cache** needs O(1) key lookup (which a doubly linked list cannot do) and O(1) promotion to the front plus tail eviction (which a hash table cannot do). Storing the doubly linked list's node references directly as the hash table's values delivers both guarantees simultaneously.\r\n:::"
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
      "puzzleId": "linear-and-associative-structures",
      "puzzleRevision": "fnv1a32:7d3fe889",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:static array": {
          "x": 452.39,
          "y": 126.82
        },
        "term:dynamic array": {
          "x": 430.6,
          "y": 288.15
        },
        "term:row-major layout": {
          "x": 748.8,
          "y": 103.49
        },
        "term:bit array": {
          "x": 624.9,
          "y": 308.72
        },
        "term:slice": {
          "x": 607.31,
          "y": 63.77
        },
        "term:singly linked list": {
          "x": 945.68,
          "y": 254.67
        },
        "term:doubly linked list": {
          "x": 769.77,
          "y": 559.67
        },
        "term:circular linked list": {
          "x": 980.66,
          "y": 546.06
        },
        "term:sentinel node": {
          "x": 1055.41,
          "y": 426.27
        },
        "term:skip list": {
          "x": 1021.4,
          "y": 342.45
        },
        "term:stack": {
          "x": 134.75,
          "y": 202.01
        },
        "term:queue": {
          "x": 228.61,
          "y": 142
        },
        "term:deque": {
          "x": 70.23,
          "y": 140.02
        },
        "term:hash function": {
          "x": 276.01,
          "y": 643.11
        },
        "term:separate chaining": {
          "x": 105.24,
          "y": 395.55
        },
        "term:open addressing": {
          "x": 119.5,
          "y": 586.17
        },
        "term:load factor": {
          "x": 208.91,
          "y": 322.05
        },
        "term:rehashing": {
          "x": 343.31,
          "y": 390.12
        },
        "term:tombstone": {
          "x": 427.24,
          "y": 598.45
        },
        "term:spatial locality": {
          "x": 768.19,
          "y": 282.98
        },
        "term:ring buffer": {
          "x": 361.69,
          "y": 52.7
        },
        "term:amortized cost": {
          "x": 544.19,
          "y": 392.06
        },
        "term:LRU cache": {
          "x": 543.71,
          "y": 513.17
        },
        "cluster:0": {
          "x": 584.17,
          "y": 208.44
        },
        "cluster:1": {
          "x": 861.24,
          "y": 425.12
        },
        "cluster:2": {
          "x": 166.92,
          "y": 74.11
        },
        "cluster:3": {
          "x": 299.83,
          "y": 494.56
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-12T13:54:58.464Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "linear-and-associative-structures",
      "puzzleRevision": "fnv1a32:7d3fe889",
      "board": {
        "width": 1150,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 575,
          "y": 183.21,
          "pinned": true
        },
        "cluster:1": {
          "x": 201.6,
          "y": 411.77,
          "pinned": true
        },
        "cluster:2": {
          "x": 940.45,
          "y": 419.71,
          "pinned": true
        },
        "cluster:3": {
          "x": 574.01,
          "y": 559.88,
          "pinned": true
        }
      },
      "bridges": {
        "term:spatial locality": {
          "x": 343.07,
          "y": 222.96,
          "pinned": false
        },
        "term:ring buffer": {
          "x": 781.44,
          "y": 276.59,
          "pinned": false
        },
        "term:amortized cost": {
          "x": 653,
          "y": 378,
          "pinned": false
        },
        "term:LRU cache": {
          "x": 437.52,
          "y": 388.44,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "static array",
          "dynamic array",
          "row-major layout",
          "bit array",
          "slice"
        ],
        "cluster:1": [
          "singly linked list",
          "doubly linked list",
          "circular linked list",
          "sentinel node",
          "skip list"
        ],
        "cluster:2": [
          "stack",
          "queue",
          "deque"
        ],
        "cluster:3": [
          "hash function",
          "separate chaining",
          "open addressing",
          "load factor",
          "rehashing",
          "tombstone"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "slice",
          "static array",
          "row-major layout",
          "dynamic array",
          "bit array"
        ],
        "cluster:1": [
          "skip list",
          "singly linked list",
          "circular linked list",
          "doubly linked list",
          "sentinel node"
        ],
        "cluster:2": [
          "queue",
          "stack",
          "deque"
        ],
        "cluster:3": [
          "rehashing",
          "hash function",
          "separate chaining",
          "open addressing",
          "load factor",
          "tombstone"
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
        "totalLength": 1168.9320179730692
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-12T13:55:24.717Z"
    },
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "linear-and-associative-structures",
      "puzzleRevision": "fnv1a32:7d3fe889",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:static array": {
          "x": 403.82,
          "y": 618.9,
          "pinned": true
        },
        "term:dynamic array": {
          "x": 470.65,
          "y": 500.41,
          "pinned": false
        },
        "term:row-major layout": {
          "x": 563.27,
          "y": 596.32,
          "pinned": true
        },
        "term:bit array": {
          "x": 462.77,
          "y": 697.2,
          "pinned": true
        },
        "term:slice": {
          "x": 289.37,
          "y": 691.18,
          "pinned": true
        },
        "term:singly linked list": {
          "x": 863.89,
          "y": 576.42,
          "pinned": false
        },
        "term:doubly linked list": {
          "x": 763.17,
          "y": 450.31,
          "pinned": false
        },
        "term:circular linked list": {
          "x": 931.37,
          "y": 423.6,
          "pinned": true
        },
        "term:sentinel node": {
          "x": 1007.37,
          "y": 551.41,
          "pinned": false
        },
        "term:skip list": {
          "x": 966.34,
          "y": 661.3,
          "pinned": false
        },
        "term:stack": {
          "x": 253.23,
          "y": 358.67,
          "pinned": false
        },
        "term:queue": {
          "x": 256.87,
          "y": 438.09,
          "pinned": false
        },
        "term:deque": {
          "x": 176.96,
          "y": 336.24,
          "pinned": false
        },
        "term:hash function": {
          "x": 587.35,
          "y": 236.91,
          "pinned": true
        },
        "term:separate chaining": {
          "x": 681.35,
          "y": 119.28,
          "pinned": true
        },
        "term:open addressing": {
          "x": 503.38,
          "y": 136.86,
          "pinned": true
        },
        "term:load factor": {
          "x": 432.48,
          "y": 242.17,
          "pinned": true
        },
        "term:rehashing": {
          "x": 491.96,
          "y": 331.54,
          "pinned": true
        },
        "term:tombstone": {
          "x": 737.36,
          "y": 228.03,
          "pinned": true
        },
        "term:spatial locality": {
          "x": 752.73,
          "y": 649.66,
          "pinned": true
        },
        "term:ring buffer": {
          "x": 318.39,
          "y": 536.12,
          "pinned": true
        },
        "term:amortized cost": {
          "x": 577.12,
          "y": 423.42,
          "pinned": true
        },
        "term:LRU cache": {
          "x": 730.42,
          "y": 337.39,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3658.58,
        "score": 3658.5834701569893
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-12T13:56:11.087Z"
    }
  },
  "board": {
    "sizeFactor": 1.2,
    "source": "author",
    "savedAt": "2026-12-12T13:54:41.876Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
