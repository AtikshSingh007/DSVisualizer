/**
 * Sorting Tracing Engine
 * 
 * Uses JavaScript Proxy to instrument sorting arrays and track operations.
 * Records comparisons, swaps, and array state changes during sorting algorithms.
 */

import { ComplexityTracker } from './complexityHelper.js';

export function createSortingTracer() {
  const trace = [];
  let isTracing = true;
  let stats = {
    comparisons: 0,
    swaps: 0,
    arrayAccesses: 0
  };
  let currentArray = null;
  let complexityTracker = null;

  // Create snapshot of current array state
  function createSnapshot(arr) {
    if (!arr) return [];
    // Handle both regular arrays and proxied arrays
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      result.push(arr[i]);
    }
    return result;
  }

  // Create a traced array with Proxy for read/write tracking
  function createTracedArray(arr) {
    const rawArray = Array.isArray(arr) ? [...arr] : [];
    currentArray = rawArray;

    const proxy = new Proxy(rawArray, {
      get(target, prop) {
        // Handle array methods and properties
        if (prop === 'length') return target.length;
        if (prop === Symbol.iterator) return target[Symbol.iterator].bind(target);
        if (typeof target[prop] === 'function') {
          return target[prop].bind(target);
        }

        const idx = Number(prop);
        if (!isNaN(idx) && idx >= 0 && idx < target.length && isTracing) {
          stats.arrayAccesses++;
          trace.push({
            type: 'read',
            index: idx,
            value: target[idx],
            arraySnapshot: createSnapshot(target),
            step: trace.length,
            timestamp: Date.now()
          });
        }

        return target[prop];
      },

      set(target, prop, value) {
        const idx = Number(prop);
        if (!isNaN(idx) && isTracing) {
          trace.push({
            type: 'write',
            index: idx,
            oldValue: target[idx],
            value,
            arraySnapshot: createSnapshot(target),
            step: trace.length,
            timestamp: Date.now()
          });
          stats.arrayAccesses++;
        }
        target[prop] = value;
        return true;
      }
    });

    return proxy;
  }

  // Helper: Record comparison between two indices
  function compare(arr, i, j) {
    if (!isTracing) return arr[i] - arr[j];

    stats.comparisons++;
    if (complexityTracker) complexityTracker.recordOperation(1);
    
    const iVal = arr[i];
    const jVal = arr[j];
    const result = iVal - jVal;

    trace.push({
      type: 'compare',
      indices: [i, j],
      values: [iVal, jVal],
      result,
      arraySnapshot: createSnapshot(currentArray || arr),
      step: trace.length,
      timestamp: Date.now()
    });

    if (complexityTracker) complexityTracker.snapshot();

    return result;
  }

  // Helper: Record and perform swap
  function swap(arr, i, j) {
    if (!isTracing) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      return;
    }

    if (i === j) return; // No need to swap if same index

    stats.swaps++;
    if (complexityTracker) complexityTracker.recordOperation(1);
    
    const iVal = arr[i];
    const jVal = arr[j];

    // Perform the actual swap
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;

    trace.push({
      type: 'swap',
      indices: [i, j],
      values: [jVal, iVal], // Values after swap
      arraySnapshot: createSnapshot(currentArray || arr),
      step: trace.length,
      timestamp: Date.now()
    });

    if (complexityTracker) complexityTracker.snapshot();
  }

  // Helper: Mark index as sorted (final position)
  function markSorted(i) {
    if (!isTracing) return;

    trace.push({
      type: 'sorted',
      index: i,
      value: currentArray ? currentArray[i] : undefined,
      arraySnapshot: createSnapshot(currentArray),
      step: trace.length,
      timestamp: Date.now()
    });
  }

  // Helper: Mark index as pivot (for quicksort)
  function setPivot(i) {
    if (!isTracing) return;

    trace.push({
      type: 'pivot',
      index: i,
      value: currentArray ? currentArray[i] : undefined,
      arraySnapshot: createSnapshot(currentArray),
      step: trace.length,
      timestamp: Date.now()
    });
  }

  // Helper: Mark indices as being in auxiliary array (for merge sort)
  function setAuxiliary(indices, values = null) {
    if (!isTracing) return;

    trace.push({
      type: 'auxiliary',
      indices: Array.isArray(indices) ? [...indices] : [indices],
      values: values ? (Array.isArray(values) ? [...values] : [values]) : null,
      arraySnapshot: createSnapshot(currentArray),
      step: trace.length,
      timestamp: Date.now()
    });
  }

  // Helper: Mark a range of indices (for merge sort subarray visualization)
  function setRange(start, end, label = 'range') {
    if (!isTracing) return;

    trace.push({
      type: 'range',
      start,
      end,
      label,
      arraySnapshot: createSnapshot(currentArray),
      step: trace.length,
      timestamp: Date.now()
    });
  }

  // Execute user sorting code
  function execute(code, inputs) {
    // Reset state
    trace.length = 0;
    isTracing = true;
    stats = {
      comparisons: 0,
      swaps: 0,
      arrayAccesses: 0
    };
    currentArray = null;
    
    // Extract algorithm name and complexity from inputs if provided
    const algorithmName = inputs.algorithmName || 'Sorting Algorithm';
    const expectedComplexity = inputs.complexity || 'O(n²)';
    
    // Initialize complexity tracker
    complexityTracker = new ComplexityTracker(algorithmName, expectedComplexity);

    try {
      // Extract array from inputs
      const inputArray = inputs.array || inputs.arr || [];
      
      if (!Array.isArray(inputArray) || inputArray.length === 0) {
        return {
          success: false,
          error: 'No valid input array provided. Use inputs.array = [5,2,8,1,9]',
          trace: [],
          array: [],
          stats,
          complexityData: null
        };
      }

      // Initialize complexity tracker with input size
      complexityTracker.initialize(inputArray.length);

      // Record initial state
      const tracedArray = createTracedArray(inputArray);
      
      trace.push({
        type: 'init',
        arraySnapshot: createSnapshot(tracedArray),
        step: trace.length,
        timestamp: Date.now()
      });
      
      complexityTracker.snapshot();

      // Create user function with tracing utilities
      const userFn = new Function(
        'arr',
        'inputs',
        'compare',
        'swap',
        'markSorted',
        'setPivot',
        'setAuxiliary',
        'setRange',
        `
        ${code}
        return solve(arr, inputs, compare, swap, markSorted, setPivot, setAuxiliary, setRange);
        `
      );

      const result = userFn(
        tracedArray,
        inputs,
        compare,
        swap,
        markSorted,
        setPivot,
        setAuxiliary,
        setRange
      );

      isTracing = false;

      // Record final state
      trace.push({
        type: 'complete',
        arraySnapshot: createSnapshot(tracedArray),
        step: trace.length,
        timestamp: Date.now()
      });
      
      complexityTracker.snapshot();

      return {
        success: true,
        trace: [...trace],
        array: createSnapshot(tracedArray),
        stats: { ...stats },
        complexityData: complexityTracker.getComplexityData(),
        result
      };
    } catch (err) {
      isTracing = false;
      return {
        success: false,
        error: err.message,
        trace: [...trace],
        array: currentArray ? createSnapshot(currentArray) : [],
        stats: { ...stats },
        complexityData: complexityTracker ? complexityTracker.getComplexityData() : null
      };
    }
  }

  return {
    execute,
    createTracedArray,
    // Export helpers for direct use if needed
    compare,
    swap,
    markSorted,
    setPivot,
    setAuxiliary,
    setRange
  };
}

export default createSortingTracer;
