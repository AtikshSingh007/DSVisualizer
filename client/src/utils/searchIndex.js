/**
 * Comprehensive Algorithm Search Index
 * Contains all 50+ algorithms from all 6 visualizers with metadata for search
 */

const searchIndex = [
  // ===== SORTING ALGORITHMS =====
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting',
    visualizer: 'sorting',
    difficulty: 'easy',
    path: '/sorting?problem=bubble-sort',
    aliases: ['bubble', 'bubblesort', 'sorting'],
    keywords: ['swap', 'adjacent', 'comparison', 'simple', 'beginner'],
    description: 'Repeatedly swap adjacent elements if they are in wrong order',
    complexity: { time: 'O(n²)', space: 'O(1)' }
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'sorting',
    visualizer: 'sorting',
    difficulty: 'easy',
    path: '/sorting?problem=selection-sort',
    aliases: ['selection', 'selectionsort'],
    keywords: ['minimum', 'swap', 'comparison', 'simple', 'beginner'],
    description: 'Find minimum element and place it at the beginning',
    complexity: { time: 'O(n²)', space: 'O(1)' }
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'sorting',
    visualizer: 'sorting',
    difficulty: 'easy',
    path: '/sorting?problem=insertion-sort',
    aliases: ['insertion', 'insertionsort'],
    keywords: ['cards', 'shift', 'comparison', 'adaptive', 'beginner'],
    description: 'Build sorted array one element at a time',
    complexity: { time: 'O(n²)', space: 'O(1)' }
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting',
    visualizer: 'sorting',
    difficulty: 'medium',
    path: '/sorting?problem=merge-sort',
    aliases: ['merge', 'mergesort'],
    keywords: ['divide', 'conquer', 'recursive', 'stable', 'efficient'],
    description: 'Divide array into halves, sort them and merge back',
    complexity: { time: 'O(n log n)', space: 'O(n)' }
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting',
    visualizer: 'sorting',
    difficulty: 'medium',
    path: '/sorting?problem=quick-sort',
    aliases: ['quick', 'quicksort'],
    keywords: ['pivot', 'partition', 'divide', 'conquer', 'recursive', 'efficient'],
    description: 'Pick a pivot and partition array around it',
    complexity: { time: 'O(n log n)', space: 'O(log n)' }
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'sorting',
    visualizer: 'sorting',
    difficulty: 'hard',
    path: '/sorting?problem=heap-sort',
    aliases: ['heap', 'heapsort'],
    keywords: ['heap', 'heapify', 'binary heap', 'comparison', 'efficient'],
    description: 'Build a max heap and repeatedly extract maximum',
    complexity: { time: 'O(n log n)', space: 'O(1)' }
  },

  // ===== GRAPH ALGORITHMS =====
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    category: 'graph',
    visualizer: 'graph',
    difficulty: 'medium',
    path: '/graph?problem=bfs',
    aliases: ['bfs', 'breadth first', 'breadth-first', 'level order'],
    keywords: ['queue', 'traversal', 'shortest path', 'level by level', 'graph'],
    description: 'Explore graph level by level using a queue',
    complexity: { time: 'O(V + E)', space: 'O(V)' }
  },
  {
    id: 'dfs',
    name: 'Depth-First Search',
    category: 'graph',
    visualizer: 'graph',
    difficulty: 'medium',
    path: '/graph?problem=dfs',
    aliases: ['dfs', 'depth first', 'depth-first'],
    keywords: ['stack', 'recursive', 'traversal', 'backtracking', 'graph'],
    description: 'Explore graph by going as deep as possible before backtracking',
    complexity: { time: 'O(V + E)', space: 'O(V)' }
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: 'graph',
    visualizer: 'graph',
    difficulty: 'hard',
    path: '/graph?problem=dijkstra',
    aliases: ['dijkstra', 'shortest path', 'weighted graph'],
    keywords: ['shortest path', 'weighted', 'priority queue', 'greedy', 'graph'],
    description: 'Find shortest paths from source to all vertices',
    complexity: { time: 'O((V + E) log V)', space: 'O(V)' }
  },
  {
    id: 'cycle-detection',
    name: 'Cycle Detection',
    category: 'graph',
    visualizer: 'graph',
    difficulty: 'medium',
    path: '/graph?problem=cycle-detection',
    aliases: ['cycle', 'detect cycle', 'circular'],
    keywords: ['cycle', 'dfs', 'backtracking', 'graph', 'detection'],
    description: 'Detect if a cycle exists in a directed graph',
    complexity: { time: 'O(V + E)', space: 'O(V)' }
  },
  {
    id: 'topological-sort',
    name: 'Topological Sort',
    category: 'graph',
    visualizer: 'graph',
    difficulty: 'hard',
    path: '/graph?problem=topological-sort',
    aliases: ['topological', 'topo sort', 'dag'],
    keywords: ['dag', 'ordering', 'directed acyclic', 'dfs', 'graph'],
    description: 'Linear ordering of vertices in a directed acyclic graph',
    complexity: { time: 'O(V + E)', space: 'O(V)' }
  },
  {
    id: 'connected-components',
    name: 'Connected Components',
    category: 'graph',
    visualizer: 'graph',
    difficulty: 'medium',
    path: '/graph?problem=connected-components',
    aliases: ['components', 'connected', 'subgraphs'],
    keywords: ['connected', 'components', 'dfs', 'bfs', 'graph'],
    description: 'Find all connected components in an undirected graph',
    complexity: { time: 'O(V + E)', space: 'O(V)' }
  },

  // ===== TREE ALGORITHMS =====
  {
    id: 'bst-search',
    name: 'Binary Search Tree - Search',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'easy',
    path: '/trees?problem=bst-search',
    aliases: ['bst', 'search', 'binary search tree', 'find'],
    keywords: ['bst', 'search', 'binary tree', 'logarithmic'],
    description: 'Search for a value in a binary search tree',
    complexity: { time: 'O(log n)', space: 'O(1)' }
  },
  {
    id: 'bst-insert',
    name: 'Binary Search Tree - Insert',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'easy',
    path: '/trees?problem=bst-insert',
    aliases: ['bst', 'insert', 'binary search tree', 'add'],
    keywords: ['bst', 'insert', 'binary tree', 'add node'],
    description: 'Insert a new value into a binary search tree',
    complexity: { time: 'O(log n)', space: 'O(1)' }
  },
  {
    id: 'bst-delete',
    name: 'Binary Search Tree - Delete',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'medium',
    path: '/trees?problem=bst-delete',
    aliases: ['bst', 'delete', 'binary search tree', 'remove'],
    keywords: ['bst', 'delete', 'binary tree', 'remove node'],
    description: 'Delete a value from a binary search tree',
    complexity: { time: 'O(log n)', space: 'O(1)' }
  },
  {
    id: 'tree-traversals',
    name: 'Tree Traversals',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'medium',
    path: '/trees?problem=tree-traversals',
    aliases: ['traversal', 'inorder', 'preorder', 'postorder'],
    keywords: ['traversal', 'inorder', 'preorder', 'postorder', 'recursive', 'dfs'],
    description: 'Traverse tree in different orders: inorder, preorder, postorder',
    complexity: { time: 'O(n)', space: 'O(h)' }
  },
  {
    id: 'bst-min-max',
    name: 'BST Min/Max',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'easy',
    path: '/trees?problem=bst-min-max',
    aliases: ['bst', 'min', 'max', 'minimum', 'maximum'],
    keywords: ['bst', 'minimum', 'maximum', 'binary search tree'],
    description: 'Find minimum and maximum values in a BST',
    complexity: { time: 'O(h)', space: 'O(1)' }
  },
  {
    id: 'avl-insert',
    name: 'AVL Tree Insert',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'hard',
    path: '/trees?problem=avl-insert',
    aliases: ['avl', 'insert', 'balanced tree', 'self-balancing'],
    keywords: ['avl', 'balanced', 'insert', 'rotation', 'self-balancing'],
    description: 'Insert node into AVL tree with automatic balancing',
    complexity: { time: 'O(log n)', space: 'O(1)' }
  },
  {
    id: 'avl-rotations',
    name: 'AVL Rotations',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'hard',
    path: '/trees?problem=avl-rotations',
    aliases: ['avl', 'rotation', 'left rotation', 'right rotation'],
    keywords: ['avl', 'rotation', 'balancing', 'self-balancing', 'll', 'rr', 'lr', 'rl'],
    description: 'Visualize AVL tree rotations for balancing',
    complexity: { time: 'O(1)', space: 'O(1)' }
  },
  {
    id: 'bst-validate',
    name: 'Validate BST',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'medium',
    path: '/trees?problem=bst-validate',
    aliases: ['validate', 'bst', 'check', 'verify'],
    keywords: ['validate', 'bst', 'check', 'verify', 'binary search tree'],
    description: 'Check if a binary tree is a valid BST',
    complexity: { time: 'O(n)', space: 'O(h)' }
  },
  {
    id: 'tree-height',
    name: 'Tree Height',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'easy',
    path: '/trees?problem=tree-height',
    aliases: ['height', 'depth', 'tree depth'],
    keywords: ['height', 'depth', 'tree', 'recursive'],
    description: 'Calculate the height of a binary tree',
    complexity: { time: 'O(n)', space: 'O(h)' }
  },
  {
    id: 'tree-level-order',
    name: 'Level Order Traversal',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'medium',
    path: '/trees?problem=tree-level-order',
    aliases: ['level order', 'bfs', 'breadth first'],
    keywords: ['level order', 'bfs', 'queue', 'breadth first', 'tree'],
    description: 'Traverse tree level by level using BFS',
    complexity: { time: 'O(n)', space: 'O(w)' }
  },
  {
    id: 'bst-kth-smallest',
    name: 'Kth Smallest in BST',
    category: 'trees',
    visualizer: 'trees',
    difficulty: 'medium',
    path: '/trees?problem=bst-kth-smallest',
    aliases: ['kth', 'smallest', 'bst', 'inorder'],
    keywords: ['kth', 'smallest', 'bst', 'inorder', 'traversal'],
    description: 'Find the kth smallest element in a BST',
    complexity: { time: 'O(k)', space: 'O(h)' }
  },

  // ===== LINKED LIST ALGORITHMS =====
  {
    id: 'singly-insert-delete',
    name: 'Singly Linked List Operations',
    category: 'linked-list',
    visualizer: 'linked-list',
    difficulty: 'easy',
    path: '/linked-list?problem=singly-insert-delete',
    aliases: ['linked list', 'singly', 'insert', 'delete'],
    keywords: ['linked list', 'insert', 'delete', 'singly', 'pointer'],
    description: 'Basic insert and delete operations on singly linked list',
    complexity: { time: 'O(n)', space: 'O(1)' }
  },
  {
    id: 'reverse-linked-list',
    name: 'Reverse Linked List',
    category: 'linked-list',
    visualizer: 'linked-list',
    difficulty: 'medium',
    path: '/linked-list?problem=reverse-linked-list',
    aliases: ['reverse', 'linked list'],
    keywords: ['reverse', 'linked list', 'pointer', 'iterative', 'recursive'],
    description: 'Reverse a singly linked list',
    complexity: { time: 'O(n)', space: 'O(1)' }
  },
  {
    id: 'detect-cycle-floyds',
    name: "Floyd's Cycle Detection",
    category: 'linked-list',
    visualizer: 'linked-list',
    difficulty: 'medium',
    path: '/linked-list?problem=detect-cycle-floyds',
    aliases: ['floyd', 'cycle', 'tortoise', 'hare', 'detect cycle'],
    keywords: ['cycle', 'floyd', 'tortoise', 'hare', 'slow', 'fast', 'pointer'],
    description: 'Detect cycle in linked list using Floyd\'s algorithm',
    complexity: { time: 'O(n)', space: 'O(1)' }
  },
  {
    id: 'doubly-linked-list-operations',
    name: 'Doubly Linked List Operations',
    category: 'linked-list',
    visualizer: 'linked-list',
    difficulty: 'medium',
    path: '/linked-list?problem=doubly-linked-list-operations',
    aliases: ['doubly', 'linked list', 'double'],
    keywords: ['doubly', 'linked list', 'insert', 'delete', 'bidirectional'],
    description: 'Operations on doubly linked list with prev and next pointers',
    complexity: { time: 'O(n)', space: 'O(1)' }
  },
  {
    id: 'merge-sorted-lists',
    name: 'Merge Two Sorted Lists',
    category: 'linked-list',
    visualizer: 'linked-list',
    difficulty: 'medium',
    path: '/linked-list?problem=merge-sorted-lists',
    aliases: ['merge', 'sorted', 'linked list'],
    keywords: ['merge', 'sorted', 'linked list', 'combine', 'two pointers'],
    description: 'Merge two sorted linked lists into one sorted list',
    complexity: { time: 'O(n + m)', space: 'O(1)' }
  },

  // ===== STACK & QUEUE ALGORITHMS =====
  {
    id: 'stack-operations',
    name: 'Stack Operations',
    category: 'stack-queue',
    visualizer: 'stack-queue',
    difficulty: 'easy',
    path: '/stack-queue?problem=stack-operations',
    aliases: ['stack', 'push', 'pop', 'lifo'],
    keywords: ['stack', 'push', 'pop', 'lifo', 'last in first out'],
    description: 'Basic stack operations: push, pop, peek',
    complexity: { time: 'O(1)', space: 'O(n)' }
  },
  {
    id: 'balanced-parentheses',
    name: 'Balanced Parentheses',
    category: 'stack-queue',
    visualizer: 'stack-queue',
    difficulty: 'medium',
    path: '/stack-queue?problem=balanced-parentheses',
    aliases: ['parentheses', 'brackets', 'balanced', 'valid'],
    keywords: ['parentheses', 'brackets', 'balanced', 'stack', 'validation'],
    description: 'Check if parentheses are balanced using a stack',
    complexity: { time: 'O(n)', space: 'O(n)' }
  },
  {
    id: 'queue-operations',
    name: 'Queue Operations',
    category: 'stack-queue',
    visualizer: 'stack-queue',
    difficulty: 'easy',
    path: '/stack-queue?problem=queue-operations',
    aliases: ['queue', 'enqueue', 'dequeue', 'fifo'],
    keywords: ['queue', 'enqueue', 'dequeue', 'fifo', 'first in first out'],
    description: 'Basic queue operations: enqueue, dequeue, peek',
    complexity: { time: 'O(1)', space: 'O(n)' }
  },
  {
    id: 'palindrome-checker',
    name: 'Palindrome Checker',
    category: 'stack-queue',
    visualizer: 'stack-queue',
    difficulty: 'easy',
    path: '/stack-queue?problem=palindrome-checker',
    aliases: ['palindrome', 'check', 'string'],
    keywords: ['palindrome', 'stack', 'queue', 'string', 'validation'],
    description: 'Check if a string is a palindrome using stack and queue',
    complexity: { time: 'O(n)', space: 'O(n)' }
  },
  {
    id: 'priority-queue-operations',
    name: 'Priority Queue Operations',
    category: 'stack-queue',
    visualizer: 'stack-queue',
    difficulty: 'medium',
    path: '/stack-queue?problem=priority-queue-operations',
    aliases: ['priority queue', 'heap', 'min heap', 'max heap'],
    keywords: ['priority queue', 'heap', 'priority', 'enqueue', 'dequeue'],
    description: 'Operations on priority queue with priorities',
    complexity: { time: 'O(log n)', space: 'O(n)' }
  },

  // ===== DYNAMIC PROGRAMMING ALGORITHMS =====
  {
    id: 'dice-combinations',
    name: 'Dice Combinations',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'medium',
    path: '/cses?problem=dice-combinations',
    aliases: ['dice', 'combinations', 'dp'],
    keywords: ['dynamic programming', 'dice', 'combinations', 'count', 'ways'],
    description: 'Count ways to reach sum n by throwing a dice',
    complexity: { time: 'O(n)', space: 'O(n)' }
  },
  {
    id: 'minimizing-coins',
    name: 'Minimizing Coins',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'medium',
    path: '/cses?problem=minimizing-coins',
    aliases: ['coins', 'minimize', 'change', 'dp'],
    keywords: ['dynamic programming', 'coins', 'minimize', 'change', 'greedy'],
    description: 'Find minimum number of coins to make sum',
    complexity: { time: 'O(n * m)', space: 'O(n)' }
  },
  {
    id: 'coin-combinations-1',
    name: 'Coin Combinations I',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'medium',
    path: '/cses?problem=coin-combinations-1',
    aliases: ['coins', 'combinations', 'dp', 'ordered'],
    keywords: ['dynamic programming', 'coins', 'combinations', 'count', 'ordered'],
    description: 'Count ordered ways to make sum using coins',
    complexity: { time: 'O(n * m)', space: 'O(n)' }
  },
  {
    id: 'coin-combinations-2',
    name: 'Coin Combinations II',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'medium',
    path: '/cses?problem=coin-combinations-2',
    aliases: ['coins', 'combinations', 'dp', 'unordered'],
    keywords: ['dynamic programming', 'coins', 'combinations', 'count', 'unordered'],
    description: 'Count unordered ways to make sum using coins',
    complexity: { time: 'O(n * m)', space: 'O(n)' }
  },
  {
    id: 'removing-digits',
    name: 'Removing Digits',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'medium',
    path: '/cses?problem=removing-digits',
    aliases: ['digits', 'remove', 'minimize', 'dp'],
    keywords: ['dynamic programming', 'digits', 'minimize', 'steps'],
    description: 'Minimize steps to reach 0 by removing digits',
    complexity: { time: 'O(n log n)', space: 'O(n)' }
  },
  {
    id: 'grid-paths',
    name: 'Grid Paths',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'medium',
    path: '/cses?problem=grid-paths',
    aliases: ['grid', 'paths', 'count', 'dp'],
    keywords: ['dynamic programming', 'grid', 'paths', 'count', '2d'],
    description: 'Count paths in a grid from top-left to bottom-right',
    complexity: { time: 'O(n * m)', space: 'O(n * m)' }
  },
  {
    id: 'edit-distance',
    name: 'Edit Distance',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'hard',
    path: '/cses?problem=edit-distance',
    aliases: ['edit', 'distance', 'levenshtein', 'dp'],
    keywords: ['dynamic programming', 'edit distance', 'levenshtein', 'string', 'similarity'],
    description: 'Find minimum edit operations to transform one string to another',
    complexity: { time: 'O(n * m)', space: 'O(n * m)' }
  },
  {
    id: 'book-shop',
    name: 'Book Shop',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'hard',
    path: '/cses?problem=book-shop',
    aliases: ['knapsack', 'book', 'shop', 'dp'],
    keywords: ['dynamic programming', 'knapsack', 'optimization', '0/1 knapsack'],
    description: 'Maximize pages within budget (0/1 knapsack)',
    complexity: { time: 'O(n * x)', space: 'O(n * x)' }
  },
  {
    id: 'longest-increasing-subsequence',
    name: 'Longest Increasing Subsequence',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'hard',
    path: '/cses?problem=longest-increasing-subsequence',
    aliases: ['lis', 'longest', 'increasing', 'subsequence', 'dp'],
    keywords: ['dynamic programming', 'lis', 'longest', 'increasing', 'subsequence', 'binary search'],
    description: 'Find length of longest increasing subsequence',
    complexity: { time: 'O(n log n)', space: 'O(n)' }
  },
  {
    id: 'money-sums',
    name: 'Money Sums',
    category: 'dynamic-programming',
    visualizer: 'cses',
    difficulty: 'medium',
    path: '/cses?problem=money-sums',
    aliases: ['money', 'sums', 'subset', 'dp'],
    keywords: ['dynamic programming', 'subset sum', 'money', 'possible sums'],
    description: 'Find all possible sums that can be formed from coins',
    complexity: { time: 'O(n * sum)', space: 'O(sum)' }
  }
];

/**
 * Get all algorithms
 */
export function getAllAlgorithms() {
  return searchIndex;
}

/**
 * Get algorithms by category
 */
export function getAlgorithmsByCategory(category) {
  return searchIndex.filter(algo => algo.category === category);
}

/**
 * Get algorithms by visualizer
 */
export function getAlgorithmsByVisualizer(visualizer) {
  return searchIndex.filter(algo => algo.visualizer === visualizer);
}

/**
 * Get algorithms by difficulty
 */
export function getAlgorithmsByDifficulty(difficulty) {
  return searchIndex.filter(algo => algo.difficulty === difficulty);
}

/**
 * Get algorithm by ID
 */
export function getAlgorithmById(id) {
  return searchIndex.find(algo => algo.id === id);
}

/**
 * Get statistics
 */
export function getSearchIndexStats() {
  return {
    total: searchIndex.length,
    byCategory: {
      sorting: searchIndex.filter(a => a.category === 'sorting').length,
      graph: searchIndex.filter(a => a.category === 'graph').length,
      trees: searchIndex.filter(a => a.category === 'trees').length,
      'linked-list': searchIndex.filter(a => a.category === 'linked-list').length,
      'stack-queue': searchIndex.filter(a => a.category === 'stack-queue').length,
      'dynamic-programming': searchIndex.filter(a => a.category === 'dynamic-programming').length
    },
    byDifficulty: {
      easy: searchIndex.filter(a => a.difficulty === 'easy').length,
      medium: searchIndex.filter(a => a.difficulty === 'medium').length,
      hard: searchIndex.filter(a => a.difficulty === 'hard').length
    }
  };
}

export default searchIndex;
