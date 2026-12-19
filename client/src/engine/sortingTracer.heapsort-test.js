/**
 * Test sortingTracer with Heap Sort
 */

import { createSortingTracer } from './sortingTracer.js';

console.log('=== Heap Sort Test ===\n');

const tracer = createSortingTracer();

const heapSortCode = `
function solve(arr, inputs, compare, swap, markSorted) {
  const n = arr.length;
  
  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }
  
  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    swap(arr, 0, i);
    markSorted(i);
    heapify(i, 0);
  }
  markSorted(0);
  
  function heapify(heapSize, rootIdx) {
    let largest = rootIdx;
    const left = 2 * rootIdx + 1;
    const right = 2 * rootIdx + 2;
    
    if (left < heapSize && compare(arr, left, largest) > 0) {
      largest = left;
    }
    
    if (right < heapSize && compare(arr, right, largest) > 0) {
      largest = right;
    }
    
    if (largest !== rootIdx) {
      swap(arr, rootIdx, largest);
      heapify(heapSize, largest);
    }
  }
  
  return arr;
}
`;

const testArray = [12, 11, 13, 5, 6, 7];
console.log('Input array:', testArray.join(', '));

const result = tracer.execute(heapSortCode, { array: testArray });

if (result.success) {
  console.log('\n✓ Success!');
  console.log('✓ Sorted array:', result.array.join(', '));
  console.log('\nStatistics:');
  console.log('  - Comparisons:', result.stats.comparisons);
  console.log('  - Swaps:', result.stats.swaps);
  console.log('  - Array accesses:', result.stats.arrayAccesses);
  console.log('  - Total trace entries:', result.trace.length);
  
  console.log('\nTrace operations breakdown:');
  const types = {};
  result.trace.forEach(entry => {
    types[entry.type] = (types[entry.type] || 0) + 1;
  });
  Object.entries(types).forEach(([type, count]) => {
    console.log(`  - ${type}: ${count}`);
  });
  
  // Verify correctness
  const isCorrect = result.array.every((val, i, arr) => i === 0 || arr[i - 1] <= val);
  console.log('\n✓ Correctly sorted:', isCorrect);
  
  if (!isCorrect) {
    console.log('ERROR: Array not properly sorted!');
    process.exit(1);
  }
} else {
  console.log('\n✗ Failed!');
  console.log('Error:', result.error);
  process.exit(1);
}

console.log('\n=== Heap Sort Test Passed ✓ ===');
