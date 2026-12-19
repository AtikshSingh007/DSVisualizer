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
      hints: ['Consider pivot selection', 'Think about partition balance'],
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
      hints: ['More edges = more work', 'Consider the E in O((V+E) log V)'],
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
      hints: ['When do you traverse the most nodes?', 'Consider element not found'],
      points: SCORING.easy.perfect,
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
      hints: ['Consider element shifting', 'Which needs to move all elements?'],
      points: SCORING.medium.perfect,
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
