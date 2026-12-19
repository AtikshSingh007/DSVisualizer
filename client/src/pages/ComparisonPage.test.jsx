import { describe, it, expect, beforeEach } from 'vitest';
import { createSortingTracer } from '../engine/sortingTracer';
import sortingProblems from '../engine/sortingProblems';

describe('ComparisonPage - Algorithm Comparison', () => {
  let testArray;

  beforeEach(() => {
    testArray = [64, 34, 25, 12, 22, 11, 90];
  });

  it('should execute bubble sort and quick sort successfully', () => {
    const bubbleSort = sortingProblems.find(p => p.id === 'bubble-sort');
    const quickSort = sortingProblems.find(p => p.id === 'quick-sort');

    const bubbleTracer = createSortingTracer();
    const bubbleResult = bubbleTracer.execute(bubbleSort.code, { arr: testArray });

    const quickTracer = createSortingTracer();
    const quickResult = quickTracer.execute(quickSort.code, { arr: testArray });

    expect(bubbleResult.success).toBe(true);
    expect(quickResult.success).toBe(true);
    expect(bubbleResult.trace.length).toBeGreaterThan(0);
    expect(quickResult.trace.length).toBeGreaterThan(0);
  });

  it('should produce sorted arrays for both algorithms', () => {
    const bubbleSort = sortingProblems.find(p => p.id === 'bubble-sort');
    const mergeSort = sortingProblems.find(p => p.id === 'merge-sort');

    const bubbleTracer = createSortingTracer();
    const bubbleResult = bubbleTracer.execute(bubbleSort.code, { arr: testArray });

    const mergeTracer = createSortingTracer();
    const mergeResult = mergeTracer.execute(mergeSort.code, { arr: testArray });

    const expectedSorted = [11, 12, 22, 25, 34, 64, 90];

    expect(bubbleResult.array).toEqual(expectedSorted);
    expect(mergeResult.array).toEqual(expectedSorted);
  });

  it('should track statistics for both algorithms', () => {
    const selectionSort = sortingProblems.find(p => p.id === 'selection-sort');
    const insertionSort = sortingProblems.find(p => p.id === 'insertion-sort');

    const selectionTracer = createSortingTracer();
    const selectionResult = selectionTracer.execute(selectionSort.code, { arr: testArray });

    const insertionTracer = createSortingTracer();
    const insertionResult = insertionTracer.execute(insertionSort.code, { arr: testArray });

    expect(selectionResult.stats).toHaveProperty('comparisons');
    expect(selectionResult.stats).toHaveProperty('swaps');
    expect(selectionResult.stats).toHaveProperty('arrayAccesses');

    expect(insertionResult.stats).toHaveProperty('comparisons');
    expect(insertionResult.stats).toHaveProperty('swaps');
    expect(insertionResult.stats).toHaveProperty('arrayAccesses');

    expect(selectionResult.stats.comparisons).toBeGreaterThan(0);
    expect(insertionResult.stats.comparisons).toBeGreaterThan(0);
  });

  it('should handle empty arrays gracefully', () => {
    const bubbleSort = sortingProblems.find(p => p.id === 'bubble-sort');
    const tracer = createSortingTracer();
    const result = tracer.execute(bubbleSort.code, { arr: [] });

    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should handle single element arrays', () => {
    const quickSort = sortingProblems.find(p => p.id === 'quick-sort');
    const tracer = createSortingTracer();
    const result = tracer.execute(quickSort.code, { arr: [42] });

    expect(result.success).toBe(true);
    expect(result.array).toEqual([42]);
  });

  it('should handle already sorted arrays', () => {
    const sortedArray = [1, 2, 3, 4, 5];
    const bubbleSort = sortingProblems.find(p => p.id === 'bubble-sort');
    
    const tracer = createSortingTracer();
    const result = tracer.execute(bubbleSort.code, { arr: sortedArray });

    expect(result.success).toBe(true);
    expect(result.array).toEqual(sortedArray);
  });

  it('should handle reverse sorted arrays', () => {
    const reverseSorted = [90, 64, 34, 25, 22, 12, 11];
    const insertionSort = sortingProblems.find(p => p.id === 'insertion-sort');
    
    const tracer = createSortingTracer();
    const result = tracer.execute(insertionSort.code, { arr: reverseSorted });

    expect(result.success).toBe(true);
    expect(result.array).toEqual([11, 12, 22, 25, 34, 64, 90]);
  });

  it('should handle arrays with duplicate values', () => {
    const duplicates = [5, 2, 8, 2, 9, 1, 5];
    const mergeSort = sortingProblems.find(p => p.id === 'merge-sort');
    
    const tracer = createSortingTracer();
    const result = tracer.execute(mergeSort.code, { arr: duplicates });

    expect(result.success).toBe(true);
    expect(result.array).toEqual([1, 2, 2, 5, 5, 8, 9]);
  });

  it('should compare performance metrics correctly', () => {
    const testArr = [5, 2, 8, 1, 9];
    const bubbleSort = sortingProblems.find(p => p.id === 'bubble-sort');
    const quickSort = sortingProblems.find(p => p.id === 'quick-sort');

    const bubbleTracer = createSortingTracer();
    const bubbleResult = bubbleTracer.execute(bubbleSort.code, { arr: testArr });

    const quickTracer = createSortingTracer();
    const quickResult = quickTracer.execute(quickSort.code, { arr: testArr });

    // Both should complete successfully
    expect(bubbleResult.success).toBe(true);
    expect(quickResult.success).toBe(true);

    // Both should have metrics
    expect(bubbleResult.stats.comparisons).toBeGreaterThan(0);
    expect(quickResult.stats.comparisons).toBeGreaterThan(0);

    // For small arrays, bubble sort often does fewer operations
    // This is just checking that we get different results
    expect(bubbleResult.stats).not.toEqual(quickResult.stats);
  });
});
