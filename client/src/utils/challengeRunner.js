/**
 * Challenge Runner Utility
 * Runs algorithms with tracers to get actual operation counts for challenges
 */

import { createSortingTracer } from '../engine/sortingTracer.js';
import sortingProblems from '../engine/sortingProblems.js';

/**
 * Run a sorting algorithm and get operation counts
 */
export function runSortingAlgorithm(algorithmName, inputArray) {
  try {
    // Find the problem/algorithm
    const problem = sortingProblems.find(
      p => p.id === algorithmName || 
          p.name?.toLowerCase().replace(/\s+/g, '-') === algorithmName ||
          p.title?.toLowerCase().replace(/\s+/g, '-') === algorithmName
    );

    if (!problem) {
      throw new Error(`Algorithm ${algorithmName} not found`);
    }

    // Create tracer
    const tracer = createSortingTracer();
    
    // Prepare inputs
    const inputs = {
      arr: Array.isArray(inputArray) ? inputArray : [],
      algorithmName: problem.title,
      complexity: problem.complexity?.time || 'O(n²)'
    };

    // Run the algorithm using execute
    const result = tracer.execute(problem.code, inputs);

    if (!result.success) {
      return {
        success: false,
        error: result.error,
        operations: 0,
      };
    }

    return {
      success: true,
      operations: result.stats.comparisons, // Primary metric for sorting
      comparisons: result.stats.comparisons,
      swaps: result.stats.swaps,
      arrayAccesses: result.stats.arrayAccesses,
      trace: result.trace,
      stats: result.stats,
      complexityData: result.complexityData,
    };
  } catch (error) {
    console.error('Error running sorting algorithm:', error);
    return {
      success: false,
      error: error.message,
      operations: 0,
    };
  }
}

/**
 * Run algorithm based on visualizer type and return operation counts
 */
export function runChallengeAlgorithm(visualizerType, algorithmName, testInput) {
  switch (visualizerType) {
    case 'sorting':
      return runSortingAlgorithm(algorithmName, testInput);
    
    case 'graph':
      // TODO: Implement graph algorithm runner
      return {
        success: false,
        error: 'Graph algorithm runner not yet implemented',
        operations: 0,
      };
    
    case 'tree':
      // TODO: Implement tree algorithm runner
      return {
        success: false,
        error: 'Tree algorithm runner not yet implemented',
        operations: 0,
      };
    
    case 'dp':
      // TODO: Implement DP algorithm runner
      return {
        success: false,
        error: 'DP algorithm runner not yet implemented',
        operations: 0,
      };
    
    case 'linked-list':
      // TODO: Implement linked list algorithm runner
      return {
        success: false,
        error: 'Linked list algorithm runner not yet implemented',
        operations: 0,
      };
    
    case 'stack-queue':
      // TODO: Implement stack/queue algorithm runner
      return {
        success: false,
        error: 'Stack/queue algorithm runner not yet implemented',
        operations: 0,
      };
    
    default:
      return {
        success: false,
        error: `Unknown visualizer type: ${visualizerType}`,
        operations: 0,
      };
  }
}

/**
 * Calculate accuracy percentage
 */
export function calculateAccuracy(predicted, actual) {
  if (actual === 0) return predicted === 0 ? 100 : 0;
  
  const difference = Math.abs(predicted - actual);
  const percentageError = (difference / actual) * 100;
  const accuracy = Math.max(0, 100 - percentageError);
  
  return Math.round(accuracy * 100) / 100; // Round to 2 decimal places
}

/**
 * Determine if prediction earns points based on tolerance
 */
export function evaluatePrediction(predicted, actual, exactTolerance = 0, partialTolerance = 2) {
  const difference = Math.abs(predicted - actual);
  
  if (difference <= exactTolerance) {
    return { status: 'perfect', isPerfect: true, isPartial: false };
  } else if (difference <= partialTolerance) {
    return { status: 'partial', isPerfect: false, isPartial: true };
  } else {
    return { status: 'incorrect', isPerfect: false, isPartial: false };
  }
}
