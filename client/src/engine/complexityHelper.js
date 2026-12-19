/**
 * Complexity Helper Module
 * 
 * Provides utilities for tracking and analyzing algorithm complexity:
 * - Operation counting
 * - Complexity calculation
 * - Real-time complexity data generation
 */

/**
 * Calculate theoretical complexity based on Big-O notation and input size
 * 
 * @param {string} complexity - Big-O notation (e.g., 'O(n²)', 'O(n log n)')
 * @param {number} n - Input size
 * @returns {number} - Theoretical operation count
 */
export function calculateTheoreticalComplexity(complexity, n) {
  const normalized = complexity.toLowerCase().replace(/\s/g, '');
  
  switch (normalized) {
    case 'o(1)':
      return 1;
    
    case 'o(logn)':
      return Math.max(1, Math.log2(n));
    
    case 'o(n)':
      return n;
    
    case 'o(nlogn)':
      return n * Math.max(1, Math.log2(n));
    
    case 'o(n²)':
    case 'o(n^2)':
      return n * n;
    
    case 'o(n³)':
    case 'o(n^3)':
      return n * n * n;
    
    case 'o(2^n)':
      return Math.pow(2, Math.min(n, 30)); // Cap to prevent overflow
    
    case 'o(n!)':
      return factorial(Math.min(n, 15)); // Cap to prevent overflow
    
    default:
      return n; // Default to linear
  }
}

/**
 * Calculate factorial (with overflow protection)
 */
function factorial(n) {
  if (n <= 1) return 1;
  if (n > 15) return Infinity; // Prevent overflow
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Infer complexity from operation counts
 * 
 * @param {Array<number>} operationCounts - Operations at each step
 * @param {number} inputSize - Size of input
 * @returns {string} - Inferred Big-O notation
 */
export function inferComplexity(operationCounts, inputSize) {
  if (!operationCounts || operationCounts.length === 0) return 'O(1)';
  
  const totalOps = operationCounts[operationCounts.length - 1] || 0;
  const n = inputSize;
  
  if (n <= 1) return 'O(n)'; // Can't infer from single element
  
  // Calculate ratios to known complexities
  const ratios = {
    'O(1)': totalOps / 1,
    'O(log n)': totalOps / Math.log2(n),
    'O(n)': totalOps / n,
    'O(n log n)': totalOps / (n * Math.log2(n)),
    'O(n²)': totalOps / (n * n),
    'O(n³)': totalOps / (n * n * n),
    'O(2^n)': totalOps / Math.pow(2, Math.min(n, 20))
  };
  
  // Find the closest match (ratio closest to a reasonable constant)
  let bestMatch = 'O(n)';
  let minDeviation = Infinity;
  
  for (const [complexity, ratio] of Object.entries(ratios)) {
    // Looking for ratios between 0.5 and 10 (reasonable constants)
    if (ratio >= 0.5 && ratio <= 10) {
      const deviation = Math.abs(Math.log(ratio));
      if (deviation < minDeviation) {
        minDeviation = deviation;
        bestMatch = complexity;
      }
    }
  }
  
  return bestMatch;
}

/**
 * Create a complexity tracker for real-time operation counting
 */
export class ComplexityTracker {
  constructor(algorithmName = 'Algorithm', expectedComplexity = 'O(n)') {
    this.algorithmName = algorithmName;
    this.expectedComplexity = expectedComplexity;
    this.operationCounts = []; // Operations at each step
    this.currentOperations = 0;
    this.inputSize = 0;
  }

  /**
   * Initialize tracker with input size
   */
  initialize(inputSize) {
    this.inputSize = inputSize;
    this.operationCounts = [0];
    this.currentOperations = 0;
  }

  /**
   * Record an operation (comparison, swap, access, etc.)
   */
  recordOperation(count = 1) {
    this.currentOperations += count;
  }

  /**
   * Take a snapshot of current operations (called at each visualization step)
   */
  snapshot() {
    this.operationCounts.push(this.currentOperations);
  }

  /**
   * Get complexity data for visualization
   */
  getComplexityData() {
    return {
      actualData: [...this.operationCounts],
      complexity: this.expectedComplexity,
      inputSize: this.inputSize,
      algorithmName: this.algorithmName,
      totalOperations: this.currentOperations,
      inferredComplexity: inferComplexity(this.operationCounts, this.inputSize)
    };
  }

  /**
   * Reset tracker
   */
  reset() {
    this.operationCounts = [0];
    this.currentOperations = 0;
    this.inputSize = 0;
  }
}

/**
 * Get algorithm complexity metadata
 * 
 * @param {string} algorithmName - Name of the algorithm
 * @returns {Object} - Complexity metadata
 */
export function getAlgorithmComplexity(algorithmName) {
  const complexityMap = {
    // Sorting algorithms
    'bubble-sort': { time: 'O(n²)', space: 'O(1)', bestCase: 'O(n)', worstCase: 'O(n²)' },
    'selection-sort': { time: 'O(n²)', space: 'O(1)', bestCase: 'O(n²)', worstCase: 'O(n²)' },
    'insertion-sort': { time: 'O(n²)', space: 'O(1)', bestCase: 'O(n)', worstCase: 'O(n²)' },
    'merge-sort': { time: 'O(n log n)', space: 'O(n)', bestCase: 'O(n log n)', worstCase: 'O(n log n)' },
    'quick-sort': { time: 'O(n log n)', space: 'O(log n)', bestCase: 'O(n log n)', worstCase: 'O(n²)' },
    'heap-sort': { time: 'O(n log n)', space: 'O(1)', bestCase: 'O(n log n)', worstCase: 'O(n log n)' },
    
    // Search algorithms
    'linear-search': { time: 'O(n)', space: 'O(1)', bestCase: 'O(1)', worstCase: 'O(n)' },
    'binary-search': { time: 'O(log n)', space: 'O(1)', bestCase: 'O(1)', worstCase: 'O(log n)' },
    
    // Graph algorithms
    'bfs': { time: 'O(V + E)', space: 'O(V)', bestCase: 'O(V + E)', worstCase: 'O(V + E)' },
    'dfs': { time: 'O(V + E)', space: 'O(V)', bestCase: 'O(V + E)', worstCase: 'O(V + E)' },
    'dijkstra': { time: 'O((V + E) log V)', space: 'O(V)', bestCase: 'O((V + E) log V)', worstCase: 'O((V + E) log V)' },
    
    // Tree algorithms
    'bst-insert': { time: 'O(log n)', space: 'O(log n)', bestCase: 'O(log n)', worstCase: 'O(n)' },
    'bst-search': { time: 'O(log n)', space: 'O(1)', bestCase: 'O(1)', worstCase: 'O(n)' },
    'avl-insert': { time: 'O(log n)', space: 'O(log n)', bestCase: 'O(log n)', worstCase: 'O(log n)' },
    
    // Dynamic Programming
    'dp-fibonacci': { time: 'O(n)', space: 'O(n)', bestCase: 'O(n)', worstCase: 'O(n)' },
    'dp-knapsack': { time: 'O(n * W)', space: 'O(n * W)', bestCase: 'O(n * W)', worstCase: 'O(n * W)' },
    
    // Default
    'default': { time: 'O(n)', space: 'O(1)', bestCase: 'O(n)', worstCase: 'O(n)' }
  };

  const normalized = algorithmName.toLowerCase().replace(/\s+/g, '-');
  return complexityMap[normalized] || complexityMap['default'];
}

/**
 * Format operation count for display
 */
export function formatOperationCount(count) {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(2)}M`;
  } else if (count >= 1000) {
    return `${(count / 1000).toFixed(2)}K`;
  }
  return count.toString();
}

export default {
  calculateTheoreticalComplexity,
  inferComplexity,
  ComplexityTracker,
  getAlgorithmComplexity,
  formatOperationCount
};
