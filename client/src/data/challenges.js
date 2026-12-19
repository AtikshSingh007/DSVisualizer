/**
 * Challenge System Data Structure
 * Supports multiple challenge types for educational engagement
 */

// Challenge types enumeration
export const ChallengeType = {
  COMPLEXITY_PREDICTION: 'complexity-prediction',
  OPERATION_COUNT: 'operation-count',
  BEST_WORST_CASE: 'best-worst-case',
};

// Difficulty levels
export const ChallengeDifficulty = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
};

// Point scoring based on difficulty and accuracy
export const SCORING = {
  easy: { perfect: 10, partial: 5 },
  medium: { perfect: 20, partial: 10 },
  hard: { perfect: 30, partial: 15 },
};

/**
 * Challenge Data Structure
 * Each challenge has:
 * - id: unique identifier
 * - type: complexity-prediction | operation-count | best-worst-case
 * - visualizer: which visualizer this belongs to (sorting, graph, tree, etc.)
 * - algorithm: specific algorithm (bubble-sort, dijkstra, etc.)
 * - difficulty: easy | medium | hard
 * - question: the challenge question text
 * - options: for multiple choice (complexity and scenario challenges)
 * - correctAnswer: correct answer (string for MC, number for operation count)
 * - explanation: detailed explanation shown after answer
 * - hints: optional hints array
 * - points: points awarded for correct answer
 */

export const challenges = {
  // ==================== SORTING CHALLENGES ====================
  sorting: [
    {
      id: 'sort-complexity-bubble',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'sorting',
      algorithm: 'bubble-sort',
      difficulty: ChallengeDifficulty.EASY,
      question: 'What is the time complexity of Bubble Sort in the worst case?',
      options: [
        { value: 'O(n)', label: 'O(n) - Linear' },
        { value: 'O(n log n)', label: 'O(n log n) - Linearithmic' },
        { value: 'O(n²)', label: 'O(n²) - Quadratic' },
        { value: 'O(2ⁿ)', label: 'O(2ⁿ) - Exponential' },
      ],
      correctAnswer: 'O(n²)',
      explanation: 'Bubble Sort has a worst-case time complexity of O(n²) because it uses nested loops. For each element (n iterations), it compares with all other elements (n iterations), resulting in n × n = n² operations.',
      hints: ['Think about the nested loops', 'Count how many comparisons for n elements'],
      points: SCORING.easy.perfect,
    },
    {
      id: 'sort-operations-bubble',
      type: ChallengeType.OPERATION_COUNT,
      visualizer: 'sorting',
      algorithm: 'bubble-sort',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'How many comparisons will Bubble Sort make on the array [5, 2, 8, 1, 9]?',
      testInput: [5, 2, 8, 1, 9],
      correctAnswer: 10,
      tolerance: 0, // exact match required
      explanation: 'For an array of length n=5, Bubble Sort makes n×(n-1)/2 comparisons in the worst case. That\'s 5×4/2 = 10 comparisons.',
      hints: ['Formula: n×(n-1)/2', 'Array length is 5'],
      points: SCORING.medium.perfect,
      partialPoints: SCORING.medium.partial,
      partialTolerance: 2, // within 2 of correct answer gets partial points
    },
    {
      id: 'sort-scenario-quick',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'sorting',
      algorithm: 'quick-sort',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'Which input is the WORST case for Quick Sort with naive pivot selection (first element)?',
      options: [
        { value: 'random', label: 'Random array [3, 7, 1, 9, 4]' },
        { value: 'sorted', label: 'Already sorted array [1, 2, 3, 4, 5]' },
        { value: 'reverse', label: 'Reverse sorted array [5, 4, 3, 2, 1]' },
        { value: 'duplicates', label: 'Array with duplicates [3, 3, 3, 3, 3]' },
      ],
      correctAnswer: 'sorted',
      explanation: 'When Quick Sort uses the first element as pivot and the array is already sorted, every partition creates highly unbalanced sub-arrays (one side has 0 elements, other has n-1). This results in O(n²) complexity instead of the average O(n log n).',
      visualExplanation: {
        bestCase: {
          scenario: 'Random or median-balanced array [3, 1, 4, 2, 5]',
          result: 'Balanced partitions → O(n log n)',
          visual: 'Tree depth: log(n) levels, each with n work',
        },
        worstCase: {
          scenario: 'Already sorted [1, 2, 3, 4, 5]',
          result: 'Unbalanced partitions → O(n²)',
          visual: 'Tree depth: n levels, degenerates to linked list',
        },
        realWorld: 'Use randomized pivot or median-of-three to avoid worst case in practice.',
      },
      hints: ['Consider pivot selection', 'Think about partition balance'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'sort-scenario-insertion-best',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'sorting',
      algorithm: 'insertion-sort',
      difficulty: ChallengeDifficulty.EASY,
      question: 'When does Insertion Sort perform BEST (fastest)?',
      options: [
        { value: 'sorted', label: 'Already sorted array [1, 2, 3, 4, 5]' },
        { value: 'reverse', label: 'Reverse sorted [5, 4, 3, 2, 1]' },
        { value: 'random', label: 'Random order [3, 1, 4, 2, 5]' },
        { value: 'duplicates', label: 'Many duplicates [2, 2, 3, 2, 3]' },
      ],
      correctAnswer: 'sorted',
      explanation: 'Insertion Sort performs best on already sorted data! Each element only needs one comparison to confirm it\'s in the right place, achieving O(n) time instead of O(n²).',
      visualExplanation: {
        bestCase: {
          scenario: 'Already sorted [1, 2, 3, 4, 5]',
          result: 'Only n-1 comparisons, no swaps → O(n)',
          visual: 'Each element: 1 comparison → "already in place" → continue',
        },
        worstCase: {
          scenario: 'Reverse sorted [5, 4, 3, 2, 1]',
          result: 'Maximum comparisons and swaps → O(n²)',
          visual: 'Each element must be shifted all the way to the front',
        },
        realWorld: 'Excellent for nearly-sorted data or small arrays. Used in Timsort for small subarrays.',
      },
      hints: ['Think about the fewest comparisons needed', 'When is each element already positioned?'],
      points: SCORING.easy.perfect,
    },
    {
      id: 'sort-scenario-merge-consistent',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'sorting',
      algorithm: 'merge-sort',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'What makes Merge Sort special compared to other sorting algorithms?',
      options: [
        { value: 'fastest', label: 'It\'s always the fastest algorithm' },
        { value: 'consistent', label: 'Same O(n log n) performance for ALL inputs' },
        { value: 'memory', label: 'It uses no extra memory' },
        { value: 'adaptive', label: 'It adapts to partially sorted data' },
      ],
      correctAnswer: 'consistent',
      explanation: 'Merge Sort is special because it has O(n log n) time complexity for best, average, AND worst cases. It always divides in half and always merges, regardless of input.',
      visualExplanation: {
        bestCase: {
          scenario: 'Any input [5, 1, 3, 2, 4]',
          result: 'O(n log n) - always divides and merges',
          visual: 'log(n) levels of division, n work per level',
        },
        worstCase: {
          scenario: 'Any input [1, 2, 3, 4, 5]',
          result: 'Still O(n log n) - same process',
          visual: 'Same tree structure regardless of input order',
        },
        realWorld: 'Predictable performance makes it ideal for real-time systems. Trade-off: requires O(n) extra space.',
      },
      hints: ['Think about divide-and-conquer', 'Does input order affect the division?'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'sort-complexity-merge',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'sorting',
      algorithm: 'merge-sort',
      difficulty: ChallengeDifficulty.EASY,
      question: 'What is the time complexity of Merge Sort in ALL cases?',
      options: [
        { value: 'O(n)', label: 'O(n)' },
        { value: 'O(n log n)', label: 'O(n log n)' },
        { value: 'O(n²)', label: 'O(n²)' },
        { value: 'O(log n)', label: 'O(log n)' },
      ],
      correctAnswer: 'O(n log n)',
      explanation: 'Merge Sort always divides the array into halves (log n levels) and merges them (n operations per level), resulting in O(n log n) time complexity for best, average, AND worst cases.',
      hints: ['Merge Sort is consistent across all inputs', 'Think divide and conquer'],
      points: SCORING.easy.perfect,
    },
  ],

  // ==================== GRAPH CHALLENGES ====================
  graph: [
    {
      id: 'graph-complexity-bfs',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'graph',
      algorithm: 'bfs',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'What is the time complexity of BFS (Breadth-First Search) using an adjacency list?',
      options: [
        { value: 'O(V)', label: 'O(V) - Vertices only' },
        { value: 'O(E)', label: 'O(E) - Edges only' },
        { value: 'O(V + E)', label: 'O(V + E) - Vertices plus Edges' },
        { value: 'O(V × E)', label: 'O(V × E) - Vertices times Edges' },
      ],
      correctAnswer: 'O(V + E)',
      explanation: 'BFS visits each vertex once (V operations) and explores each edge once (E operations), resulting in O(V + E) time complexity when using an adjacency list representation.',
      hints: ['Consider visiting vertices AND traversing edges', 'Not multiplication'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'graph-scenario-bfs-vs-dfs',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'graph',
      algorithm: 'bfs-dfs',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'Which scenario is BEST suited for BFS over DFS?',
      options: [
        { value: 'shortest-path', label: 'Finding shortest path in unweighted graph' },
        { value: 'cycle-detection', label: 'Detecting cycles in a graph' },
        { value: 'topological-sort', label: 'Topological sorting' },
        { value: 'memory-efficient', label: 'When memory is very limited' },
      ],
      correctAnswer: 'shortest-path',
      explanation: 'BFS is optimal for finding shortest paths in unweighted graphs because it explores level by level. The first time it reaches the target, it has found the shortest path.',
      visualExplanation: {
        bestCase: {
          scenario: 'Shortest path: BFS finds target at minimum distance',
          result: 'First arrival = shortest path guaranteed',
          visual: 'Level-order traversal: 1→2→3... distances',
        },
        worstCase: {
          scenario: 'Deep trees: BFS requires lots of queue memory',
          result: 'Queue can hold entire level (O(V) space)',
          visual: 'Wide tree: queue size explodes with branching factor',
        },
        realWorld: 'Use BFS for shortest paths (social networks, mazes). Use DFS for memory-constrained problems.',
      },
      hints: ['Think about level-by-level exploration', 'First visit vs deepest path'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'graph-scenario-dijkstra',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'graph',
      algorithm: 'dijkstra',
      difficulty: ChallengeDifficulty.HARD,
      question: 'Which graph structure makes Dijkstra\'s algorithm slowest?',
      options: [
        { value: 'sparse', label: 'Sparse graph (few edges)' },
        { value: 'dense', label: 'Dense graph (many edges)' },
        { value: 'tree', label: 'Tree structure (no cycles)' },
        { value: 'disconnected', label: 'Disconnected graph' },
      ],
      correctAnswer: 'dense',
      explanation: 'Dijkstra\'s algorithm is slowest on dense graphs because it must process more edges. With a binary heap, complexity is O((V+E) log V). Dense graphs have E ≈ V², making this O(V² log V) compared to O(V log V) for sparse graphs.',
      visualExplanation: {
        bestCase: {
          scenario: 'Sparse graph: Few edges to process',
          result: 'E ≈ V → O(V log V)',
          visual: 'Tree-like structure: each node has ~1-2 edges',
        },
        worstCase: {
          scenario: 'Dense graph: Maximum edges',
          result: 'E ≈ V² → O(V² log V)',
          visual: 'Complete graph: every node connected to all others',
        },
        realWorld: 'For dense graphs, consider Fibonacci heap (O(E + V log V)) or even simpler array-based approach.',
      },
      hints: ['More edges = more work', 'Consider the E in O((V+E) log V)'],
      points: SCORING.hard.perfect,
    },
    {
      id: 'graph-scenario-negative-weights',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'graph',
      algorithm: 'shortest-path',
      difficulty: ChallengeDifficulty.HARD,
      question: 'Which algorithm FAILS with negative edge weights?',
      options: [
        { value: 'bellman-ford', label: 'Bellman-Ford algorithm' },
        { value: 'dijkstra', label: 'Dijkstra\'s algorithm' },
        { value: 'floyd-warshall', label: 'Floyd-Warshall algorithm' },
        { value: 'bfs', label: 'BFS (unweighted)' },
      ],
      correctAnswer: 'dijkstra',
      explanation: 'Dijkstra\'s algorithm assumes non-negative weights and greedily picks the minimum distance. With negative weights, it might mark a node as "done" before finding a shorter path through negative edges.',
      visualExplanation: {
        bestCase: {
          scenario: 'Non-negative weights: Dijkstra works perfectly',
          result: 'O((V+E) log V) with binary heap',
          visual: 'Greedy choice is always correct with positive weights',
        },
        worstCase: {
          scenario: 'Negative weights: Dijkstra gives wrong answer',
          result: 'Algorithm assumes finalized distances are optimal',
          visual: 'Example: A→B (5), B→C (2), A→C (-10) fails',
        },
        realWorld: 'Use Bellman-Ford for negative weights (O(VE)), or Floyd-Warshall for all-pairs (O(V³)).',
      },
      hints: ['Think about greedy assumptions', 'Can a "finalized" distance be improved?'],
      points: SCORING.hard.perfect,
    },
  ],

  // ==================== TREE CHALLENGES ====================
  tree: [
    {
      id: 'tree-complexity-bst-balanced',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'tree',
      algorithm: 'bst-search',
      difficulty: ChallengeDifficulty.EASY,
      question: 'What is the time complexity of searching in a BALANCED Binary Search Tree?',
      options: [
        { value: 'O(1)', label: 'O(1) - Constant' },
        { value: 'O(log n)', label: 'O(log n) - Logarithmic' },
        { value: 'O(n)', label: 'O(n) - Linear' },
        { value: 'O(n log n)', label: 'O(n log n) - Linearithmic' },
      ],
      correctAnswer: 'O(log n)',
      explanation: 'In a balanced BST, each comparison eliminates half of the remaining nodes. This halving process means searching takes log₂(n) operations, giving O(log n) time complexity.',
      hints: ['Balanced means roughly half eliminated each step', 'Think binary search'],
      points: SCORING.easy.perfect,
    },
    {
      id: 'tree-scenario-bst-worst',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'tree',
      algorithm: 'bst-insert',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'Which insertion sequence creates the WORST case BST structure?',
      options: [
        { value: 'random', label: 'Random: [5, 2, 8, 1, 9, 3]' },
        { value: 'sorted', label: 'Sorted: [1, 2, 3, 4, 5, 6]' },
        { value: 'alternating', label: 'Alternating: [3, 1, 5, 2, 4, 6]' },
        { value: 'balanced', label: 'Balanced: [4, 2, 6, 1, 3, 5, 7]' },
      ],
      correctAnswer: 'sorted',
      explanation: 'Inserting sorted values into a BST creates a completely unbalanced tree (essentially a linked list). Each new node becomes a right child, resulting in O(n) height and O(n) search time instead of O(log n).',
      visualExplanation: {
        bestCase: {
          scenario: 'Balanced insertion [4, 2, 6, 1, 3, 5, 7]',
          result: 'Tree height: log(n), search O(log n)',
          visual: 'Binary tree structure with even distribution',
        },
        worstCase: {
          scenario: 'Sorted insertion [1, 2, 3, 4, 5, 6]',
          result: 'Tree height: n, search O(n)',
          visual: 'Degenerates to linked list: 1→2→3→4→5→6',
        },
        realWorld: 'Solution: Use self-balancing trees (AVL, Red-Black) or randomize input order.',
      },
      hints: ['Consider tree height', 'What creates a linked list?'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'tree-complexity-avl-rotation',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'tree',
      algorithm: 'avl-rotation',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'What is the time complexity of a single AVL tree rotation?',
      options: [
        { value: 'O(1)', label: 'O(1) - Constant' },
        { value: 'O(log n)', label: 'O(log n) - Logarithmic' },
        { value: 'O(n)', label: 'O(n) - Linear' },
        { value: 'O(n log n)', label: 'O(n log n) - Linearithmic' },
      ],
      correctAnswer: 'O(1)',
      explanation: 'A single rotation in an AVL tree only involves updating a constant number of pointers (typically 3-6 pointer updates), regardless of tree size. This makes rotation O(1) constant time.',
      hints: ['Count the pointer changes', 'Does tree size matter for one rotation?'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'tree-scenario-avl-vs-bst',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'tree',
      algorithm: 'avl-vs-bst',
      difficulty: ChallengeDifficulty.HARD,
      question: 'When is AVL tree overhead NOT worth it compared to simple BST?',
      options: [
        { value: 'frequent-search', label: 'Frequent searches with rare insertions' },
        { value: 'one-time-build', label: 'One-time build from sorted data, then read-only' },
        { value: 'frequent-insert', label: 'Very frequent insertions and deletions' },
        { value: 'worst-case', label: 'Need guaranteed worst-case performance' },
      ],
      correctAnswer: 'one-time-build',
      explanation: 'If you build from sorted data once and never modify, AVL\'s rebalancing overhead provides no benefit. Better to use sorted array with binary search O(log n) or build a perfectly balanced BST once.',
      visualExplanation: {
        bestCase: {
          scenario: 'AVL shines: frequent operations on dynamic data',
          result: 'Guarantees O(log n) for all operations always',
          visual: 'Self-balancing prevents worst-case degeneration',
        },
        worstCase: {
          scenario: 'AVL overhead wasted: static sorted data',
          result: 'Rotations during build, then never used again',
          visual: 'Could use simpler structure like sorted array',
        },
        realWorld: 'Use AVL for databases/caches with unpredictable operations. Use simpler structures for static data.',
      },
      hints: ['Think about rebalancing cost vs benefit', 'When is balancing unnecessary?'],
      points: SCORING.hard.perfect,
    },
    {
      id: 'tree-scenario-heap-vs-bst',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'tree',
      algorithm: 'heap-vs-bst',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'Which operation is FASTER in a Binary Heap than in a BST?',
      options: [
        { value: 'find-min', label: 'Finding minimum element' },
        { value: 'search-any', label: 'Searching for any element' },
        { value: 'find-successor', label: 'Finding in-order successor' },
        { value: 'range-query', label: 'Range queries (find all in range)' },
      ],
      correctAnswer: 'find-min',
      explanation: 'Binary Heap has O(1) access to minimum (or maximum in max-heap) because it\'s always at the root. BST needs O(log n) to find minimum (leftmost node).',
      visualExplanation: {
        bestCase: {
          scenario: 'Heap: Get min/max in O(1)',
          result: 'Root always contains the min (min-heap)',
          visual: 'Direct access: heap[0] → minimum',
        },
        worstCase: {
          scenario: 'BST: Search arbitrary element O(log n)',
          result: 'Must traverse tree path',
          visual: 'No direct access, must follow pointers',
        },
        realWorld: 'Use heap for priority queues (get-min). Use BST for sorted order and range queries.',
      },
      hints: ['Where is the minimum in each structure?', 'Heap property vs BST property'],
      points: SCORING.medium.perfect,
    },
  ],

  // ==================== DYNAMIC PROGRAMMING CHALLENGES ====================
  dp: [
    {
      id: 'dp-complexity-fibonacci',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'dp',
      algorithm: 'fibonacci',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'What is the time complexity of computing Fibonacci(n) using dynamic programming (memoization)?',
      options: [
        { value: 'O(n)', label: 'O(n) - Linear' },
        { value: 'O(n²)', label: 'O(n²) - Quadratic' },
        { value: 'O(2ⁿ)', label: 'O(2ⁿ) - Exponential' },
        { value: 'O(log n)', label: 'O(log n) - Logarithmic' },
      ],
      correctAnswer: 'O(n)',
      explanation: 'With memoization, each Fibonacci number from 0 to n is computed exactly once and stored. This reduces the exponential O(2ⁿ) naive recursion to linear O(n) time.',
      hints: ['Each subproblem solved once', 'How many subproblems for F(n)?'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'dp-scenario-when-use',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'dp',
      algorithm: 'dp-applicability',
      difficulty: ChallengeDifficulty.HARD,
      question: 'Which problem characteristic makes it a GOOD candidate for dynamic programming?',
      options: [
        { value: 'greedy', label: 'Greedy choice property alone' },
        { value: 'overlapping', label: 'Overlapping subproblems + optimal substructure' },
        { value: 'divide-conquer', label: 'Can be divided into independent subproblems' },
        { value: 'sorting', label: 'Requires sorting the input first' },
      ],
      correctAnswer: 'overlapping',
      explanation: 'DP requires TWO properties: (1) Overlapping subproblems (same subproblems solved multiple times) and (2) Optimal substructure (optimal solution contains optimal solutions to subproblems).',
      visualExplanation: {
        bestCase: {
          scenario: 'Fibonacci: F(5) needs F(4) and F(3), F(4) needs F(3) again',
          result: 'Overlapping! Memoize F(3) and reuse',
          visual: 'Recursion tree has many duplicate nodes',
        },
        worstCase: {
          scenario: 'Merge Sort: each subarray is independent',
          result: 'No overlapping! DP not needed',
          visual: 'Divide-and-conquer tree has unique subproblems',
        },
        realWorld: 'DP vs D&C: Merge Sort (independent) uses D&C. Fibonacci (overlapping) uses DP.',
      },
      hints: ['Think about repeated subproblems', 'What makes memoization useful?'],
      points: SCORING.hard.perfect,
    },
    {
      id: 'dp-operations-coin-change',
      type: ChallengeType.OPERATION_COUNT,
      visualizer: 'dp',
      algorithm: 'coin-change',
      difficulty: ChallengeDifficulty.HARD,
      question: 'For amount=5 with coins [1,2,3], how many subproblems (dp table cells) are computed?',
      testInput: { amount: 5, coins: [1, 2, 3] },
      correctAnswer: 6,
      tolerance: 0,
      explanation: 'The dp table has size (amount + 1) = 6, computing values for amounts 0, 1, 2, 3, 4, and 5. Each cell represents one subproblem.',
      hints: ['DP table size is amount + 1', 'Count cells from 0 to amount'],
      points: SCORING.hard.perfect,
      partialPoints: SCORING.hard.partial,
      partialTolerance: 1,
    },
    {
      id: 'dp-scenario-space-optimization',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'dp',
      algorithm: 'dp-space',
      difficulty: ChallengeDifficulty.HARD,
      question: 'When can you optimize DP space from O(n) to O(1)?',
      options: [
        { value: 'always', label: 'Always possible with any DP problem' },
        { value: 'few-prev', label: 'When only a few previous states are needed (e.g., Fibonacci)' },
        { value: 'never', label: 'Never possible, must store all states' },
        { value: 'sorted', label: 'When input is sorted' },
      ],
      correctAnswer: 'few-prev',
      explanation: 'Space can be optimized when each state only depends on a constant number of previous states. Fibonacci only needs F(n-1) and F(n-2), so instead of O(n) array, use two variables.',
      visualExplanation: {
        bestCase: {
          scenario: 'Fibonacci: F(n) = F(n-1) + F(n-2)',
          result: 'Only need 2 previous values → O(1) space',
          visual: 'Two variables: prev1, prev2 → sliding window',
        },
        worstCase: {
          scenario: 'Longest Common Subsequence: needs entire DP table',
          result: 'Must maintain 2D table → O(mn) space',
          visual: 'Each cell depends on many previous cells',
        },
        realWorld: 'Always look for space optimization patterns. Many 2D DPs can become 1D with rolling arrays.',
      },
      hints: ['How many previous values are needed?', 'Can you use a sliding window?'],
      points: SCORING.hard.perfect,
    },
  ],

  // ==================== LINKED LIST CHALLENGES ====================
  linkedList: [
    {
      id: 'll-complexity-insert',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'linked-list',
      algorithm: 'insert-at-head',
      difficulty: ChallengeDifficulty.EASY,
      question: 'What is the time complexity of inserting a node at the HEAD of a linked list?',
      options: [
        { value: 'O(1)', label: 'O(1) - Constant' },
        { value: 'O(log n)', label: 'O(log n) - Logarithmic' },
        { value: 'O(n)', label: 'O(n) - Linear' },
        { value: 'O(n²)', label: 'O(n²) - Quadratic' },
      ],
      correctAnswer: 'O(1)',
      explanation: 'Inserting at the head only requires creating a new node and updating two pointers (new node\'s next and head pointer), regardless of list length. This is constant time O(1).',
      hints: ['Direct access to head', 'No traversal needed'],
      points: SCORING.easy.perfect,
    },
    {
      id: 'll-scenario-search',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'linked-list',
      algorithm: 'search',
      difficulty: ChallengeDifficulty.EASY,
      question: 'What is the WORST case for searching an element in a linked list?',
      options: [
        { value: 'first', label: 'Element is the first node' },
        { value: 'middle', label: 'Element is in the middle' },
        { value: 'last', label: 'Element is the last node or not present' },
        { value: 'random', label: 'Element is at random position' },
      ],
      correctAnswer: 'last',
      explanation: 'The worst case is when the element is at the end or not in the list at all. You must traverse all n nodes before finding it or confirming it doesn\'t exist, resulting in O(n) time.',
      visualExplanation: {
        bestCase: {
          scenario: 'Element at head: search([5,3,8,1], 5)',
          result: 'Found immediately → O(1)',
          visual: 'head → [5] ✓ FOUND',
        },
        worstCase: {
          scenario: 'Element at end or missing: search([5,3,8,1], 1)',
          result: 'Must traverse entire list → O(n)',
          visual: 'head → [5] → [3] → [8] → [1] ✓ or not found',
        },
        realWorld: 'Linked lists don\'t support binary search. Use for sequential access patterns, not random access.',
      },
      hints: ['When do you traverse the most nodes?', 'Consider element not found'],
      points: SCORING.easy.perfect,
    },
    {
      id: 'll-scenario-array-vs-linked',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'linked-list',
      algorithm: 'array-vs-linked',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'When is a linked list BETTER than an array?',
      options: [
        { value: 'random-access', label: 'Frequent random access by index' },
        { value: 'frequent-insert-delete', label: 'Frequent insertions/deletions at beginning' },
        { value: 'cache-locality', label: 'Need good cache performance' },
        { value: 'binary-search', label: 'Need to perform binary search' },
      ],
      correctAnswer: 'frequent-insert-delete',
      explanation: 'Linked lists excel at insertions/deletions at the beginning (O(1)) while arrays require shifting all elements (O(n)). This makes linked lists ideal for stacks, queues, and undo systems.',
      visualExplanation: {
        bestCase: {
          scenario: 'Insert at head: Linked list O(1) vs Array O(n)',
          result: 'Just update pointers, no shifting needed',
          visual: 'new→[5]→[3]→[8] (2 pointer updates)',
        },
        worstCase: {
          scenario: 'Random access: Array O(1) vs Linked list O(n)',
          result: 'Must traverse from head to index',
          visual: 'arr[5] instant vs list: traverse 5 nodes',
        },
        realWorld: 'Use arrays for random access and cache locality. Use linked lists for dynamic insert/delete heavy workloads.',
      },
      hints: ['Think about insert/delete at beginning', 'What requires shifting?'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'll-scenario-doubly-linked',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'linked-list',
      algorithm: 'doubly-linked',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'What operation is FASTER in doubly-linked list than singly-linked?',
      options: [
        { value: 'insert-head', label: 'Insert at head' },
        { value: 'delete-node', label: 'Delete node given pointer to it' },
        { value: 'search', label: 'Search for an element' },
        { value: 'memory', label: 'Memory efficiency' },
      ],
      correctAnswer: 'delete-node',
      explanation: 'Deleting a node given a pointer to it is O(1) in doubly-linked (direct access to prev) but O(n) in singly-linked (must traverse from head to find prev).',
      visualExplanation: {
        bestCase: {
          scenario: 'Doubly-linked delete: prev ← [X] → next',
          result: 'Update prev.next and next.prev → O(1)',
          visual: 'prev.next = X.next; next.prev = X.prev',
        },
        worstCase: {
          scenario: 'Singly-linked delete: need to find prev',
          result: 'Must traverse from head → O(n)',
          visual: 'head → ... → prev → [X] → next (find prev first)',
        },
        realWorld: 'Doubly-linked used in browser history (back/forward), LRU cache, and text editors (bidirectional navigation).',
      },
      hints: ['Think about accessing previous node', 'Bidirectional vs unidirectional'],
      points: SCORING.medium.perfect,
    },
  ],

  // ==================== STACK/QUEUE CHALLENGES ====================
  stackQueue: [
    {
      id: 'sq-complexity-stack-push',
      type: ChallengeType.COMPLEXITY_PREDICTION,
      visualizer: 'stack-queue',
      algorithm: 'stack-push',
      difficulty: ChallengeDifficulty.EASY,
      question: 'What is the time complexity of push operation on a stack?',
      options: [
        { value: 'O(1)', label: 'O(1) - Constant' },
        { value: 'O(log n)', label: 'O(log n) - Logarithmic' },
        { value: 'O(n)', label: 'O(n) - Linear' },
        { value: 'O(n²)', label: 'O(n²) - Quadratic' },
      ],
      correctAnswer: 'O(1)',
      explanation: 'Stack push adds an element to the top in constant time. It only requires updating the top pointer and adding one element, regardless of stack size.',
      hints: ['Direct access to top', 'No shifting needed'],
      points: SCORING.easy.perfect,
    },
    {
      id: 'sq-scenario-queue-impl',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'stack-queue',
      algorithm: 'queue-implementation',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'Which implementation makes queue dequeue operation SLOWEST?',
      options: [
        { value: 'linked-list', label: 'Linked list with head/tail pointers' },
        { value: 'array-fixed', label: 'Fixed-size array with shift operation' },
        { value: 'circular-array', label: 'Circular array with front/rear pointers' },
        { value: 'two-stacks', label: 'Two stacks implementation' },
      ],
      correctAnswer: 'array-fixed',
      explanation: 'Using a fixed array where dequeue shifts all remaining elements left results in O(n) time per dequeue. All other implementations achieve O(1) dequeue by using pointers or amortized constant time.',
      visualExplanation: {
        bestCase: {
          scenario: 'Linked list or circular array',
          result: 'Dequeue O(1) - just move pointer',
          visual: 'head/front pointer moves to next element',
        },
        worstCase: {
          scenario: 'Fixed array with shift: [1,2,3,4,5]',
          result: 'Remove 1, then shift all: [2,3,4,5,_] → O(n)',
          visual: 'Must move all n-1 elements one position left',
        },
        realWorld: 'Use circular buffers for fixed-size queues (ring buffers in networking). Use linked lists for dynamic size.',
      },
      hints: ['Consider element shifting', 'Which needs to move all elements?'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'sq-scenario-stack-use-case',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'stack-queue',
      algorithm: 'stack-applications',
      difficulty: ChallengeDifficulty.MEDIUM,
      question: 'Which problem is BEST solved using a stack?',
      options: [
        { value: 'bfs', label: 'Breadth-first search in a graph' },
        { value: 'parentheses', label: 'Matching parentheses/brackets validation' },
        { value: 'printer-queue', label: 'Printer job queue (FIFO)' },
        { value: 'lru-cache', label: 'LRU cache implementation' },
      ],
      correctAnswer: 'parentheses',
      explanation: 'Parentheses matching is perfect for stacks: push opening brackets, pop and match closing brackets. LIFO (Last In First Out) nature matches the nesting structure.',
      visualExplanation: {
        bestCase: {
          scenario: 'Matching parentheses: "{[()]}"',
          result: 'Push {, [, (, then pop and match ), ], }',
          visual: 'Stack mirrors nesting: last opened must close first',
        },
        worstCase: {
          scenario: 'BFS needs queue (FIFO), not stack (LIFO)',
          result: 'Stack would give DFS, not BFS',
          visual: 'Level-order needs FIFO to process layer by layer',
        },
        realWorld: 'Stack applications: function call stack, undo/redo, expression evaluation, backtracking.',
      },
      hints: ['Think about LIFO vs FIFO', 'What requires nesting or reversal?'],
      points: SCORING.medium.perfect,
    },
    {
      id: 'sq-scenario-queue-use-case',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'stack-queue',
      algorithm: 'queue-applications',
      difficulty: ChallengeDifficulty.EASY,
      question: 'Which scenario naturally requires a queue (FIFO)?',
      options: [
        { value: 'undo-redo', label: 'Undo/Redo functionality' },
        { value: 'task-scheduling', label: 'Task scheduling (first come, first served)' },
        { value: 'recursion', label: 'Recursive function calls' },
        { value: 'dfs', label: 'Depth-first search' },
      ],
      correctAnswer: 'task-scheduling',
      explanation: 'Task scheduling with FCFS (First Come First Served) is the classic queue use case. Tasks are processed in arrival order, which is exactly what FIFO (queue) provides.',
      visualExplanation: {
        bestCase: {
          scenario: 'Task queue: T1, T2, T3 arrive in order',
          result: 'Process T1 → T2 → T3 (fair ordering)',
          visual: 'enqueue(T1), enqueue(T2), dequeue(T1), dequeue(T2)...',
        },
        worstCase: {
          scenario: 'Stack (LIFO) for tasks: unfair!',
          result: 'Latest task processed first (starves old tasks)',
          visual: 'T1 waits while T2, T3... get processed first',
        },
        realWorld: 'Queue applications: BFS, printer spooling, CPU scheduling, request handling, breadth-first processing.',
      },
      hints: ['Think about fairness and order', 'First come, first served'],
      points: SCORING.easy.perfect,
    },
    {
      id: 'sq-scenario-monotonic-stack',
      type: ChallengeType.BEST_WORST_CASE,
      visualizer: 'stack-queue',
      algorithm: 'monotonic-stack',
      difficulty: ChallengeDifficulty.HARD,
      question: 'What problem is efficiently solved using a monotonic stack?',
      options: [
        { value: 'sorting', label: 'Sorting an array' },
        { value: 'next-greater', label: 'Finding next greater element for each element' },
        { value: 'binary-search', label: 'Binary search' },
        { value: 'reversing', label: 'Reversing an array' },
      ],
      correctAnswer: 'next-greater',
      explanation: 'Next Greater Element problem is classic monotonic stack: maintain decreasing stack, pop smaller elements when larger element arrives. This gives O(n) solution vs O(n²) brute force.',
      visualExplanation: {
        bestCase: {
          scenario: 'Next Greater [4,5,2,25]: Use monotonic stack',
          result: 'O(n) - each element pushed/popped once',
          visual: 'Stack:[4] → [5] (4<5, pop 4, answer:5) → [5,2] → [25]...',
        },
        worstCase: {
          scenario: 'Brute force: nested loops',
          result: 'O(n²) - for each element, scan right',
          visual: 'For each i, check i+1, i+2, ... until greater found',
        },
        realWorld: 'Monotonic stacks/queues: stock span problem, sliding window maximum, largest rectangle in histogram.',
      },
      hints: ['Think about maintaining order in stack', 'When to pop elements?'],
      points: SCORING.hard.perfect,
    },
  ],
};

/**
 * Get challenges for a specific visualizer
 */
export function getChallengesByVisualizer(visualizerName) {
  return challenges[visualizerName] || [];
}

/**
 * Get a specific challenge by ID
 */
export function getChallengeById(id) {
  for (const visualizer in challenges) {
    const challenge = challenges[visualizer].find(c => c.id === id);
    if (challenge) return challenge;
  }
  return null;
}

/**
 * Get challenges by difficulty
 */
export function getChallengesByDifficulty(visualizerName, difficulty) {
  const visualizerChallenges = challenges[visualizerName] || [];
  return visualizerChallenges.filter(c => c.difficulty === difficulty);
}

/**
 * Get challenges by type
 */
export function getChallengesByType(visualizerName, type) {
  const visualizerChallenges = challenges[visualizerName] || [];
  return visualizerChallenges.filter(c => c.type === type);
}

/**
 * Calculate score based on user's answer
 */
export function calculateScore(challenge, userAnswer, actualValue = null) {
  if (challenge.type === ChallengeType.OPERATION_COUNT) {
    // For operation count challenges, check tolerance
    const diff = Math.abs(userAnswer - challenge.correctAnswer);
    
    if (diff === challenge.tolerance) {
      return { score: challenge.points, status: 'perfect', message: 'Perfect!' };
    } else if (diff <= challenge.partialTolerance) {
      return { 
        score: challenge.partialPoints, 
        status: 'partial', 
        message: `Close! Off by ${diff}` 
      };
    } else {
      return { 
        score: 0, 
        status: 'incorrect', 
        message: `Incorrect. The answer was ${challenge.correctAnswer}` 
      };
    }
  } else {
    // For multiple choice challenges
    if (userAnswer === challenge.correctAnswer) {
      return { score: challenge.points, status: 'perfect', message: 'Correct!' };
    } else {
      return { 
        score: 0, 
        status: 'incorrect', 
        message: `Incorrect. The correct answer is ${challenge.correctAnswer}` 
      };
    }
  }
}

/**
 * Get random challenge from visualizer
 */
export function getRandomChallenge(visualizerName) {
  const visualizerChallenges = challenges[visualizerName] || [];
  if (visualizerChallenges.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * visualizerChallenges.length);
  return visualizerChallenges[randomIndex];
}
