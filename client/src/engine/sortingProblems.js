/**
 * Sorting Algorithm Problems with Code Templates
 * Contains various sorting algorithms with visualization support
 */

const sortingProblems = [
  {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    difficulty: 'easy',
    category: 'comparison',
    description: 'Repeatedly swap adjacent elements if they are in wrong order. The largest element "bubbles" to the end in each pass.',
    approach: 'Compare adjacent pairs and swap if out of order. After each pass, the largest unsorted element is in its final position.',
    complexity: {
      time: 'O(n²)',
      space: 'O(1)'
    },
    inputFields: [
      { name: 'arr', label: 'Array to Sort', type: 'array', defaultValue: [64, 34, 25, 12, 22, 11, 90] }
    ],
    code: `function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  const { arr: inputArr } = inputs;
  arr = [...inputArr]; // Create a copy
  
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    setRange(0, n - i - 1);
    let swapped = false;
    
    for (let j = 0; j < n - i - 1; j++) {
      // Compare adjacent elements
      const cmp = compare(arr, j, j + 1);
      
      if (cmp > 0) {
        // Swap if out of order
        swap(arr, j, j + 1);
        swapped = true;
      }
    }
    
    // Mark the last element of this pass as sorted
    markSorted(n - i - 1);
    
    // If no swaps were made, array is sorted
    if (!swapped) break;
  }
  
  // Mark remaining elements as sorted
  for (let i = 0; i < n; i++) {
    markSorted(i);
  }
  
  return { sorted: arr };
}`
  },
  {
    id: 'selection-sort',
    title: 'Selection Sort',
    difficulty: 'easy',
    category: 'comparison',
    description: 'Find the minimum element in the unsorted portion and place it at the beginning. Repeat for remaining unsorted elements.',
    approach: 'In each pass, select the smallest element from the unsorted portion and swap it with the first unsorted element.',
    complexity: {
      time: 'O(n²)',
      space: 'O(1)'
    },
    inputFields: [
      { name: 'arr', label: 'Array to Sort', type: 'array', defaultValue: [64, 25, 12, 22, 11] }
    ],
    code: `function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  const { arr: inputArr } = inputs;
  arr = [...inputArr];
  
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    setRange(i, n - 1);
    let minIdx = i;
    
    // Find minimum element in unsorted portion
    for (let j = i + 1; j < n; j++) {
      const cmp = compare(arr, j, minIdx);
      if (cmp < 0) {
        minIdx = j;
      }
    }
    
    // Swap minimum element with first unsorted element
    if (minIdx !== i) {
      swap(arr, i, minIdx);
    }
    
    // Mark current position as sorted
    markSorted(i);
  }
  
  // Mark last element as sorted
  markSorted(n - 1);
  
  return { sorted: arr };
}`
  },
  {
    id: 'insertion-sort',
    title: 'Insertion Sort',
    difficulty: 'easy',
    category: 'comparison',
    description: 'Build the sorted array one element at a time by inserting each element into its correct position in the sorted portion.',
    approach: 'Take one element at a time and insert it into the correct position in the already sorted portion by shifting larger elements right.',
    complexity: {
      time: 'O(n²)',
      space: 'O(1)'
    },
    inputFields: [
      { name: 'arr', label: 'Array to Sort', type: 'array', defaultValue: [12, 11, 13, 5, 6] }
    ],
    code: `function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  const { arr: inputArr } = inputs;
  arr = [...inputArr];
  
  const n = arr.length;
  
  // First element is considered sorted
  markSorted(0);
  
  for (let i = 1; i < n; i++) {
    setRange(0, i);
    let j = i;
    
    // Insert arr[i] into sorted portion arr[0...i-1]
    while (j > 0 && compare(arr, j - 1, j) > 0) {
      swap(arr, j - 1, j);
      j--;
    }
    
    // Mark up to current position as sorted
    markSorted(i);
  }
  
  return { sorted: arr };
}`
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    difficulty: 'medium',
    category: 'divide-conquer',
    description: 'Divide the array into halves recursively until single elements, then merge them back in sorted order.',
    approach: 'Divide array in half recursively. When arrays of size 1 are reached, merge them back together in sorted order.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)'
    },
    inputFields: [
      { name: 'arr', label: 'Array to Sort', type: 'array', defaultValue: [38, 27, 43, 3, 9, 82, 10] }
    ],
    code: `function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  const { arr: inputArr } = inputs;
  arr = [...inputArr];
  
  function merge(arr, left, mid, right) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    // Merge the two sorted halves
    while (i < leftArr.length && j < rightArr.length) {
      // Highlight auxiliary arrays being merged
      setAuxiliary([left + i, mid + 1 + j]);
      
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      k++;
    }
    
    // Copy remaining elements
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
    
    // Mark merged range as sorted
    for (let idx = left; idx <= right; idx++) {
      markSorted(idx);
    }
  }
  
  function mergeSort(arr, left, right) {
    if (left < right) {
      setRange(left, right);
      const mid = Math.floor((left + right) / 2);
      
      // Sort left half
      mergeSort(arr, left, mid);
      
      // Sort right half
      mergeSort(arr, mid + 1, right);
      
      // Merge sorted halves
      merge(arr, left, mid, right);
    } else if (left === right) {
      markSorted(left);
    }
  }
  
  mergeSort(arr, 0, arr.length - 1);
  
  return { sorted: arr };
}`
  },
  {
    id: 'quick-sort',
    title: 'Quick Sort',
    difficulty: 'medium',
    category: 'divide-conquer',
    description: 'Select a pivot element and partition the array so smaller elements are on the left and larger on the right. Recursively sort the partitions.',
    approach: 'Choose a pivot (last element). Partition array around pivot. Recursively apply to left and right partitions.',
    complexity: {
      time: 'O(n log n) average, O(n²) worst',
      space: 'O(log n)'
    },
    inputFields: [
      { name: 'arr', label: 'Array to Sort', type: 'array', defaultValue: [10, 7, 8, 9, 1, 5] }
    ],
    code: `function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  const { arr: inputArr } = inputs;
  arr = [...inputArr];
  
  function partition(arr, low, high) {
    // Choose last element as pivot
    const pivotIdx = high;
    setPivot(pivotIdx);
    setRange(low, high);
    
    let i = low - 1; // Index of smaller element
    
    for (let j = low; j < high; j++) {
      // Compare current element with pivot
      const cmp = compare(arr, j, pivotIdx);
      
      if (cmp < 0) {
        i++;
        swap(arr, i, j);
      }
    }
    
    // Place pivot in correct position
    swap(arr, i + 1, high);
    
    return i + 1;
  }
  
  function quickSort(arr, low, high) {
    if (low < high) {
      // Partition and get pivot index
      const pi = partition(arr, low, high);
      
      // Mark pivot as sorted
      markSorted(pi);
      
      // Recursively sort elements before and after partition
      quickSort(arr, low, pi - 1);
      quickSort(arr, pi + 1, high);
    } else if (low === high) {
      markSorted(low);
    }
  }
  
  quickSort(arr, 0, arr.length - 1);
  
  return { sorted: arr };
}`
  },
  {
    id: 'heap-sort',
    title: 'Heap Sort',
    difficulty: 'hard',
    category: 'heap-based',
    description: 'Build a max heap from the array, then repeatedly extract the maximum element and place it at the end.',
    approach: 'Build max heap. Swap root (max) with last element. Reduce heap size and heapify root. Repeat until heap size is 1.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(1)'
    },
    inputFields: [
      { name: 'arr', label: 'Array to Sort', type: 'array', defaultValue: [12, 11, 13, 5, 6, 7] }
    ],
    code: `function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  const { arr: inputArr } = inputs;
  arr = [...inputArr];
  
  const n = arr.length;
  
  function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    setRange(i, n - 1);
    setPivot(i);
    
    // Check if left child is larger than root
    if (left < n && compare(arr, left, largest) > 0) {
      largest = left;
    }
    
    // Check if right child is larger than current largest
    if (right < n && compare(arr, right, largest) > 0) {
      largest = right;
    }
    
    // If largest is not root, swap and continue heapifying
    if (largest !== i) {
      swap(arr, i, largest);
      heapify(arr, n, largest);
    }
  }
  
  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    // Move current root to end
    swap(arr, 0, i);
    markSorted(i);
    
    // Heapify the reduced heap
    heapify(arr, i, 0);
  }
  
  markSorted(0);
  
  return { sorted: arr };
}`
  },
  {
    id: 'custom-sort',
    title: 'Custom Sorting Algorithm',
    difficulty: 'custom',
    category: 'custom',
    description: 'Write your own sorting algorithm. Use the provided helper functions to visualize comparisons, swaps, and sorted elements.',
    approach: 'Implement your sorting logic using compare(), swap(), markSorted(), and other visualization helpers.',
    complexity: {
      time: 'Depends on implementation',
      space: 'Depends on implementation'
    },
    inputFields: [
      { name: 'arr', label: 'Array to Sort', type: 'array', defaultValue: [5, 2, 8, 1, 9] }
    ],
    code: `function solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange) {
  const { arr: inputArr } = inputs;
  arr = [...inputArr];
  
  // TODO: Implement your sorting algorithm here
  // Available helper functions:
  // - compare(arr, i, j): Compare elements at indices i and j
  // - swap(arr, i, j): Swap elements at indices i and j
  // - markSorted(i): Mark element at index i as sorted
  // - setPivot(i): Highlight element at index i as pivot
  // - setAuxiliary(indices): Highlight auxiliary elements
  // - setRange(start, end): Set the current working range
  
  const n = arr.length;
  
  // Example: Simple bubble sort implementation
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (compare(arr, j, j + 1) > 0) {
        swap(arr, j, j + 1);
      }
    }
    markSorted(n - i - 1);
  }
  markSorted(0);
  
  return { sorted: arr };
}`
  }
];

export default sortingProblems;
