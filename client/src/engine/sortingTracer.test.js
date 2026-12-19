/**
 * Manual test for sortingTracer.js
 * Run this with: node sortingTracer.test.js
 */

import { createSortingTracer } from './sortingTracer.js';

// Test 1: Bubble Sort
console.log('=== Test 1: Bubble Sort ===');
const tracer1 = createSortingTracer();

const bubbleSortCode = `
function solve(arr, inputs, compare, swap, markSorted) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (compare(arr, j, j + 1) > 0) {
        swap(arr, j, j + 1);
      }
    }
    markSorted(n - i - 1);
  }
  
  return arr;
}
`;

const result1 = tracer1.execute(bubbleSortCode, { array: [5, 2, 8, 1, 9] });
console.log('Success:', result1.success);
console.log('Sorted Array:', result1.array);
console.log('Stats:', result1.stats);
console.log('Trace length:', result1.trace.length);
console.log('Sample trace entries:');
result1.trace.slice(0, 5).forEach(entry => {
  console.log(`  ${entry.type}:`, entry);
});

// Test 2: Selection Sort
console.log('\n=== Test 2: Selection Sort ===');
const tracer2 = createSortingTracer();

const selectionSortCode = `
function solve(arr, inputs, compare, swap, markSorted) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (compare(arr, j, minIdx) < 0) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      swap(arr, i, minIdx);
    }
    markSorted(i);
  }
  markSorted(n - 1);
  
  return arr;
}
`;

const result2 = tracer2.execute(selectionSortCode, { array: [64, 25, 12, 22, 11] });
console.log('Success:', result2.success);
console.log('Sorted Array:', result2.array);
console.log('Stats:', result2.stats);
console.log('Trace length:', result2.trace.length);

// Test 3: Quick Sort with pivot
console.log('\n=== Test 3: Quick Sort ===');
const tracer3 = createSortingTracer();

const quickSortCode = `
function solve(arr, inputs, compare, swap, markSorted, setPivot) {
  
  function partition(low, high) {
    const pivotIdx = high;
    setPivot(pivotIdx);
    const pivot = arr[pivotIdx];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      if (compare(arr, j, pivotIdx) < 0) {
        i++;
        swap(arr, i, j);
      }
    }
    swap(arr, i + 1, high);
    return i + 1;
  }
  
  function quickSort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      markSorted(pi);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    } else if (low === high) {
      markSorted(low);
    }
  }
  
  quickSort(0, arr.length - 1);
  return arr;
}
`;

const result3 = tracer3.execute(quickSortCode, { array: [10, 7, 8, 9, 1, 5] });
console.log('Success:', result3.success);
console.log('Sorted Array:', result3.array);
console.log('Stats:', result3.stats);
console.log('Trace length:', result3.trace.length);
console.log('Pivot operations:', result3.trace.filter(t => t.type === 'pivot').length);

// Test 4: Error handling
console.log('\n=== Test 4: Error Handling ===');
const tracer4 = createSortingTracer();

const errorCode = `
function solve(arr) {
  throw new Error('Intentional error');
}
`;

const result4 = tracer4.execute(errorCode, { array: [3, 1, 2] });
console.log('Success:', result4.success);
console.log('Error:', result4.error);
console.log('Trace length:', result4.trace.length);

// Test 5: Empty array
console.log('\n=== Test 5: Empty Array ===');
const tracer5 = createSortingTracer();
const result5 = tracer5.execute(bubbleSortCode, { array: [] });
console.log('Success:', result5.success);
console.log('Error:', result5.error);

console.log('\n=== All Tests Complete ===');
