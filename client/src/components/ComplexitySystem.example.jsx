/**
 * Example: How to integrate the Complexity Visualization System
 * 
 * This file demonstrates how to use all complexity components together
 * in a visualizer page.
 */

import { useState, useEffect } from 'react';
import ComplexityPanel from './ComplexityPanel';
import ComplexityBadge, { ComplexityBadgeGroup } from './ComplexityBadge';
import ComplexityModal from './ComplexityModal';
import ComplexityGraph from './ComplexityGraph';
import { createSortingTracer } from '../engine/sortingTracer';
import { getAlgorithmComplexity } from '../engine/complexityHelper';

/**
 * Example 1: Using ComplexityPanel in a Sorting Visualizer
 */
function SortingVisualizerWithComplexity() {
  const [complexityData, setComplexityData] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // Sample sorting algorithm code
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
      
      for (let i = 0; i < n; i++) {
        markSorted(i);
      }
      
      return arr;
    }
  `;

  const runVisualization = async () => {
    setIsRunning(true);
    
    // Create tracer and execute
    const tracer = createSortingTracer();
    const result = tracer.execute(bubbleSortCode, {
      array: [5, 2, 8, 1, 9, 3, 7],
      algorithmName: 'Bubble Sort',
      complexity: 'O(n²)'
    });

    if (result.success) {
      // Set complexity data for visualization
      setComplexityData(result.complexityData);
    }
    
    setIsRunning(false);
  };

  return (
    <div className="sorting-visualizer">
      <h1>Bubble Sort Visualizer</h1>
      
      <button onClick={runVisualization} disabled={isRunning}>
        {isRunning ? 'Running...' : 'Run Bubble Sort'}
      </button>

      {/* Floating Complexity Panel */}
      <ComplexityPanel
        complexityData={complexityData}
        defaultVisible={true}
        position="right"
      />
    </div>
  );
}

/**
 * Example 2: Using ComplexityBadge with Modal
 */
function AlgorithmCardWithComplexity({ algorithmName, algorithmId }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const complexity = getAlgorithmComplexity(algorithmId);

  return (
    <div className="algorithm-card">
      <h3>{algorithmName}</h3>
      
      {/* Show time and space complexity badges */}
      <ComplexityBadgeGroup
        timeComplexity={complexity.time}
        spaceComplexity={complexity.space}
        onTimeClick={() => setIsModalOpen(true)}
        onSpaceClick={() => setIsModalOpen(true)}
      />

      {/* Complexity explanation modal */}
      <ComplexityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        complexity={complexity.time}
      />
    </div>
  );
}

/**
 * Example 3: Using ComplexityGraph standalone
 */
function ComplexityComparison() {
  // Sample data showing operation counts at each step
  const bubbleSortData = [0, 1, 2, 4, 7, 11, 16, 22, 29, 37, 46];
  const quickSortData = [0, 1, 3, 5, 8, 11, 14, 17, 20, 22, 24];

  return (
    <div className="complexity-comparison">
      <h2>Algorithm Comparison</h2>
      
      <div className="comparison-graphs">
        <div className="graph-container">
          <h3>Bubble Sort</h3>
          <ComplexityGraph
            actualData={bubbleSortData}
            complexity="O(n²)"
            inputSize={10}
            algorithmName="Bubble Sort"
            showTheoretical={true}
          />
        </div>
        
        <div className="graph-container">
          <h3>Quick Sort</h3>
          <ComplexityGraph
            actualData={quickSortData}
            complexity="O(n log n)"
            inputSize={10}
            algorithmName="Quick Sort"
            showTheoretical={true}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Example 4: Custom complexity tracking
 */
function CustomAlgorithmWithComplexity() {
  const [complexityData, setComplexityData] = useState(null);

  useEffect(() => {
    // Simulate an algorithm running
    const operationCounts = [];
    let ops = 0;
    
    // Simulate O(n log n) operations
    const n = 100;
    for (let i = 1; i <= n; i++) {
      ops += Math.log2(i);
      operationCounts.push(Math.floor(ops));
    }

    setComplexityData({
      actualData: operationCounts,
      complexity: 'O(n log n)',
      inputSize: n,
      algorithmName: 'Merge Sort',
      totalOperations: Math.floor(ops)
    });
  }, []);

  return (
    <div className="custom-algorithm">
      <h2>Custom Algorithm Complexity</h2>
      
      {complexityData && (
        <>
          <ComplexityBadge
            complexity={complexityData.complexity}
            showLabel={true}
            onClick={() => alert('Show complexity modal')}
            size="large"
          />
          
          <ComplexityGraph
            actualData={complexityData.actualData}
            complexity={complexityData.complexity}
            inputSize={complexityData.inputSize}
            algorithmName={complexityData.algorithmName}
            showTheoretical={true}
          />
        </>
      )}
    </div>
  );
}

/**
 * Integration Guide
 * 
 * To integrate the complexity system into your visualizer:
 * 
 * 1. Import the complexity components:
 *    import ComplexityPanel from './components/ComplexityPanel';
 *    import { getAlgorithmComplexity } from './engine/complexityHelper';
 * 
 * 2. When executing your tracer, pass algorithm metadata:
 *    const result = tracer.execute(code, {
 *      array: [5, 2, 8, 1, 9],
 *      algorithmName: 'Quick Sort',
 *      complexity: 'O(n log n)'
 *    });
 * 
 * 3. Add the ComplexityPanel component:
 *    <ComplexityPanel
 *      complexityData={result.complexityData}
 *      defaultVisible={true}
 *      position="right"
 *    />
 * 
 * 4. The panel will:
 *    - Show real-time complexity graph
 *    - Display complexity badge
 *    - Track operations automatically
 *    - Save user's show/hide preference
 *    - Provide educational modal on badge click
 */

export {
  SortingVisualizerWithComplexity,
  AlgorithmCardWithComplexity,
  ComplexityComparison,
  CustomAlgorithmWithComplexity
};
