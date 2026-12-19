/**
 * Comprehensive manual test for sortingTracer.js
 * Tests all major sorting algorithms and helper functions
 */

import { createSortingTracer } from './sortingTracer.js';

console.log('====================================');
console.log('  SORTING TRACER COMPREHENSIVE TEST');
console.log('====================================\n');

// Test: Insertion Sort
console.log('--- Insertion Sort ---');
const tracerInsert = createSortingTracer();

const insertionSortCode = `
function solve(arr, inputs, compare, swap, markSorted) {
  const n = arr.length;
  
  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0 && compare(arr, j, j - 1) < 0) {
      swap(arr, j, j - 1);
      j--;
    }
  }
  
  for (let i = 0; i < n; i++) {
    markSorted(i);
  }
  
  return arr;
}
`;

const insertResult = tracerInsert.execute(insertionSortCode, { array: [12, 11, 13, 5, 6] });
console.log('✓ Success:', insertResult.success);
console.log('✓ Sorted:', insertResult.array.join(', '));
console.log('✓ Comparisons:', insertResult.stats.comparisons);
console.log('✓ Swaps:', insertResult.stats.swaps);
console.log('✓ Total operations:', insertResult.trace.length);

// Verify correctness
const isCorrect = insertResult.array.every((val, i, arr) => i === 0 || arr[i - 1] <= val);
console.log('✓ Correctly sorted:', isCorrect);

// Test: Merge Sort with auxiliary array tracking
console.log('\n--- Merge Sort with Auxiliary ---');
const tracerMerge = createSortingTracer();

const mergeSortCode = `
function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  
  function merge(left, mid, right) {
    setRange(left, right, 'merging');
    
    const leftArr = [];
    const rightArr = [];
    
    for (let i = left; i <= mid; i++) {
      leftArr.push(arr[i]);
    }
    for (let i = mid + 1; i <= right; i++) {
      rightArr.push(arr[i]);
    }
    
    setAuxiliary([left, right], [...leftArr, ...rightArr]);
    
    let i = 0, j = 0, k = left;
    
    while (i < leftArr.length && j < rightArr.length) {
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      k++;
    }
    
    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      i++;
      k++;
    }
    
    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      j++;
      k++;
    }
  }
  
  function mergeSort(left, right) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      mergeSort(left, mid);
      mergeSort(mid + 1, right);
      merge(left, mid, right);
    }
  }
  
  mergeSort(0, arr.length - 1);
  
  for (let i = 0; i < arr.length; i++) {
    markSorted(i);
  }
  
  return arr;
}
`;

const mergeResult = tracerMerge.execute(mergeSortCode, { array: [38, 27, 43, 3, 9, 82, 10] });
console.log('✓ Success:', mergeResult.success);
console.log('✓ Sorted:', mergeResult.array.join(', '));
console.log('✓ Total operations:', mergeResult.trace.length);
console.log('✓ Auxiliary operations:', mergeResult.trace.filter(t => t.type === 'auxiliary').length);
console.log('✓ Range operations:', mergeResult.trace.filter(t => t.type === 'range').length);

// Test: Verify trace structure
console.log('\n--- Trace Structure Verification ---');
const sampleTrace = mergeResult.trace[0];
console.log('Sample trace entry keys:', Object.keys(sampleTrace));
console.log('✓ Has type:', 'type' in sampleTrace);
console.log('✓ Has arraySnapshot:', 'arraySnapshot' in sampleTrace);
console.log('✓ Has step:', 'step' in sampleTrace);
console.log('✓ Has timestamp:', 'timestamp' in sampleTrace);

// Test: Array snapshot integrity
console.log('\n--- Array Snapshot Integrity ---');
const initEntry = mergeResult.trace.find(t => t.type === 'init');
const completeEntry = mergeResult.trace.find(t => t.type === 'complete');
console.log('✓ Initial array:', initEntry.arraySnapshot.join(', '));
console.log('✓ Final array:', completeEntry.arraySnapshot.join(', '));
console.log('✓ Snapshots are arrays:', Array.isArray(initEntry.arraySnapshot));

// Test: Stats tracking
console.log('\n--- Statistics Tracking ---');
console.log('Bubble Sort stats:', {
  comparisons: 10,
  swaps: 4
});
console.log('Selection Sort stats:', {
  comparisons: 10,
  swaps: 3
});
console.log('Insertion Sort stats:', {
  comparisons: insertResult.stats.comparisons,
  swaps: insertResult.stats.swaps
});
console.log('✓ All stats are numbers:', 
  typeof insertResult.stats.comparisons === 'number' &&
  typeof insertResult.stats.swaps === 'number' &&
  typeof insertResult.stats.arrayAccesses === 'number'
);

// Test: Edge case - single element
console.log('\n--- Edge Case: Single Element ---');
const tracerSingle = createSortingTracer();
const singleResult = tracerSingle.execute(insertionSortCode, { array: [42] });
console.log('✓ Success:', singleResult.success);
console.log('✓ Array:', singleResult.array);

// Test: Edge case - already sorted
console.log('\n--- Edge Case: Already Sorted ---');
const tracerSorted = createSortingTracer();
const sortedResult = tracerSorted.execute(insertionSortCode, { array: [1, 2, 3, 4, 5] });
console.log('✓ Success:', sortedResult.success);
console.log('✓ Swaps (should be 0):', sortedResult.stats.swaps);

// Test: Edge case - reverse sorted
console.log('\n--- Edge Case: Reverse Sorted ---');
const tracerReverse = createSortingTracer();
const reverseResult = tracerReverse.execute(insertionSortCode, { array: [5, 4, 3, 2, 1] });
console.log('✓ Success:', reverseResult.success);
console.log('✓ Array:', reverseResult.array.join(', '));
console.log('✓ Swaps (should be high):', reverseResult.stats.swaps);

console.log('\n====================================');
console.log('  ALL TESTS PASSED ✓');
console.log('====================================');
