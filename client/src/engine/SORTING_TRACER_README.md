# Sorting Tracer API Documentation

The `sortingTracer.js` module provides automatic tracing for sorting algorithms using JavaScript Proxies.

## Basic Usage

```javascript
import { createSortingTracer } from './sortingTracer.js';

const tracer = createSortingTracer();

const code = `
function solve(arr, inputs, compare, swap, markSorted) {
  // Your sorting algorithm here
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (compare(arr, j, j + 1) > 0) {
        swap(arr, j, j + 1);
      }
    }
    markSorted(arr.length - i - 1);
  }
  return arr;
}
`;

const result = tracer.execute(code, { array: [5, 2, 8, 1, 9] });
```

## API Reference

### `createSortingTracer()`

Creates a new sorting tracer instance.

**Returns:** Object with methods:
- `execute(code, inputs)`: Execute user sorting code with tracing
- `createTracedArray(arr)`: Create a Proxy-wrapped array
- Helper functions: `compare`, `swap`, `markSorted`, `setPivot`, `setAuxiliary`, `setRange`

### `execute(code, inputs)`

Executes user sorting code with automatic tracing.

**Parameters:**
- `code` (string): JavaScript code containing a `solve()` function
- `inputs` (object): Must contain `array` property with the array to sort

**Returns:** Object with:
- `success` (boolean): Whether execution succeeded
- `trace` (array): Ordered list of operations
- `array` (array): Final sorted array
- `stats` (object): Statistics (comparisons, swaps, arrayAccesses)
- `result` (any): Return value from solve function
- `error` (string): Error message if `success` is false

### Helper Functions

These functions are provided to the user's `solve()` function:

#### `compare(arr, i, j)`

Records a comparison between two array indices.

**Parameters:**
- `arr`: The array being sorted
- `i`, `j`: Indices to compare

**Returns:** Comparison result (negative if arr[i] < arr[j], 0 if equal, positive if arr[i] > arr[j])

**Trace Entry:**
```javascript
{
  type: 'compare',
  indices: [i, j],
  values: [arr[i], arr[j]],
  result: comparisonResult,
  arraySnapshot: [...arr],
  step: number,
  timestamp: number
}
```

#### `swap(arr, i, j)`

Records and performs a swap between two array indices.

**Parameters:**
- `arr`: The array being sorted
- `i`, `j`: Indices to swap

**Trace Entry:**
```javascript
{
  type: 'swap',
  indices: [i, j],
  values: [arr[i], arr[j]], // Values after swap
  arraySnapshot: [...arr],
  step: number,
  timestamp: number
}
```

#### `markSorted(i)`

Marks an index as being in its final sorted position.

**Parameters:**
- `i`: Index that is now sorted

**Trace Entry:**
```javascript
{
  type: 'sorted',
  index: i,
  value: arr[i],
  arraySnapshot: [...arr],
  step: number,
  timestamp: number
}
```

#### `setPivot(i)`

Marks an index as the current pivot (useful for quicksort visualization).

**Parameters:**
- `i`: Pivot index

**Trace Entry:**
```javascript
{
  type: 'pivot',
  index: i,
  value: arr[i],
  arraySnapshot: [...arr],
  step: number,
  timestamp: number
}
```

#### `setAuxiliary(indices, values)`

Marks indices as being in an auxiliary array (useful for merge sort visualization).

**Parameters:**
- `indices`: Array of indices or single index
- `values` (optional): Array of values or single value

**Trace Entry:**
```javascript
{
  type: 'auxiliary',
  indices: [index1, index2, ...],
  values: [val1, val2, ...] || null,
  arraySnapshot: [...arr],
  step: number,
  timestamp: number
}
```

#### `setRange(start, end, label)`

Marks a range of indices (useful for visualizing subarrays in divide-and-conquer algorithms).

**Parameters:**
- `start`: Start index
- `end`: End index
- `label` (optional): Label for this range (default: 'range')

**Trace Entry:**
```javascript
{
  type: 'range',
  start: start,
  end: end,
  label: 'range',
  arraySnapshot: [...arr],
  step: number,
  timestamp: number
}
```

## Example: Bubble Sort

```javascript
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

const result = tracer.execute(bubbleSortCode, { array: [5, 2, 8, 1, 9] });

// Result:
// {
//   success: true,
//   trace: [...], // Array of trace entries
//   array: [1, 2, 5, 8, 9],
//   stats: { comparisons: 10, swaps: 4, arrayAccesses: 49 }
// }
```

## Example: Quick Sort

```javascript
const quickSortCode = `
function solve(arr, inputs, compare, swap, markSorted, setPivot) {
  
  function partition(low, high) {
    const pivotIdx = high;
    setPivot(pivotIdx);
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
```

## Example: Merge Sort

```javascript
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
```

## Trace Entry Types

All trace entries include:
- `type`: Operation type
- `arraySnapshot`: Copy of array state at this step
- `step`: Sequential step number
- `timestamp`: Timestamp in milliseconds

Additional fields depend on the operation type:

| Type | Additional Fields |
|------|------------------|
| `init` | (none) |
| `read` | `index`, `value` |
| `write` | `index`, `oldValue`, `value` |
| `compare` | `indices`, `values`, `result` |
| `swap` | `indices`, `values` |
| `sorted` | `index`, `value` |
| `pivot` | `index`, `value` |
| `auxiliary` | `indices`, `values` |
| `range` | `start`, `end`, `label` |
| `complete` | (none) |

## Statistics

The `stats` object includes:
- `comparisons`: Number of compare() calls
- `swaps`: Number of swap() calls
- `arrayAccesses`: Total read/write operations on the array

## Error Handling

If execution fails, the result object will have:
```javascript
{
  success: false,
  error: "Error message",
  trace: [...], // Trace up to the point of failure
  array: [...], // Array state at failure
  stats: {...}  // Stats accumulated before failure
}
```

## Implementation Details

- Uses JavaScript Proxy to intercept array access
- Tracks all read/write operations automatically
- Creates array snapshots at each step for visualization
- Helper functions explicitly record semantic operations (compare, swap, etc.)
- Supports all major sorting algorithms: bubble, selection, insertion, merge, quick, heap
