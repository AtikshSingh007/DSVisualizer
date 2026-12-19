import { useEffect, useState } from 'react';
import './SortingCanvas.css';

/**
 * SortingCanvas - Visualizes sorting algorithms with animated bar chart
 */
export default function SortingCanvas({ trace, currentStep, stats, complexity }) {
  const [barStates, setBarStates] = useState({});
  const [displayArray, setDisplayArray] = useState([]);

  // Update display array and bar states based on current step
  useEffect(() => {
    if (!trace || trace.length === 0) {
      setBarStates({});
      setDisplayArray([]);
      return;
    }

    // Get current array state from trace
    const currentTrace = trace[currentStep];
    if (currentTrace && currentTrace.arraySnapshot) {
      setDisplayArray(currentTrace.arraySnapshot);
    }

    const states = {};
    
    // Get current trace step for highlighting
    if (currentTrace) {
      switch (currentTrace.type) {
        case 'compare':
          // Mark indices being compared
          if (currentTrace.indices) {
            currentTrace.indices.forEach(idx => {
              states[idx] = 'comparing';
            });
          }
          break;
          
        case 'swap':
          // Mark indices being swapped
          if (currentTrace.indices) {
            currentTrace.indices.forEach(idx => {
              states[idx] = 'swapping';
            });
          }
          break;
          
        case 'sorted':
          // Mark index as sorted
          if (currentTrace.index !== undefined) {
            states[currentTrace.index] = 'sorted';
          }
          break;
          
        case 'pivot':
          // Mark pivot element
          if (currentTrace.index !== undefined) {
            states[currentTrace.index] = 'pivot';
          }
          break;
          
        case 'auxiliary':
          // Mark elements in auxiliary array
          if (currentTrace.indices) {
            currentTrace.indices.forEach(idx => {
              states[idx] = 'auxiliary';
            });
          }
          break;
          
        case 'write':
          // Mark index being written to
          if (currentTrace.index !== undefined) {
            states[currentTrace.index] = 'comparing';
          }
          break;
      }
    }
    
    // Apply all sorted markers from previous steps (cumulative)
    for (let i = 0; i <= currentStep; i++) {
      if (trace[i] && trace[i].type === 'sorted' && trace[i].index !== undefined) {
        states[trace[i].index] = 'sorted';
      }
    }

    setBarStates(states);
  }, [trace, currentStep]);

  // Handle empty state
  if (!displayArray || displayArray.length === 0) {
    return (
      <div className="sorting-canvas-container">
        <div className="sorting-empty-state">
          <div className="empty-icon">📊</div>
          <h3>No Data to Visualize</h3>
          <p>Enter an array and click "Visualize" to see the sorting algorithm in action.</p>
        </div>
      </div>
    );
  }

  // Calculate bar dimensions
  const maxValue = Math.max(...displayArray.map(v => Math.abs(v)));
  const barWidth = Math.max(20, Math.min(80, (100 / displayArray.length) - 2));
  const showValue = displayArray.length <= 30; // Show values only for smaller arrays

  // Get bar color class based on state
  const getBarClass = (index) => {
    const state = barStates[index] || 'default';
    return `sorting-bar sorting-bar-${state}`;
  };

  // Calculate bar height (percentage of container)
  const getBarHeight = (value) => {
    if (maxValue === 0) return 10;
    return Math.max(10, (Math.abs(value) / maxValue) * 85);
  };

  return (
    <div className="sorting-canvas-container">
      {/* Stats Panel */}
      <div className="sorting-stats-panel">
        <div className="stat-item">
          <span className="stat-label">Comparisons</span>
          <span className="stat-value">{stats?.comparisons || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Swaps</span>
          <span className="stat-value">{stats?.swaps || 0}</span>
        </div>
        {stats?.accesses !== undefined && (
          <div className="stat-item">
            <span className="stat-label">Array Accesses</span>
            <span className="stat-value">{stats.accesses}</span>
          </div>
        )}
        {complexity && (
          <>
            <div className="stat-item">
              <span className="stat-label">Time Complexity</span>
              <span className="stat-value complexity">{complexity.time}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Space Complexity</span>
              <span className="stat-value complexity">{complexity.space}</span>
            </div>
          </>
        )}
      </div>

      {/* Bar Chart */}
      <div className="sorting-bars-container">
        <div className="sorting-bars" style={{ 
          gridTemplateColumns: `repeat(${displayArray.length}, 1fr)`,
          gap: displayArray.length > 50 ? '1px' : '4px'
        }}>
          {displayArray.map((value, index) => (
            <div
              key={index}
              className="sorting-bar-wrapper"
              style={{ width: displayArray.length > 50 ? 'auto' : `${barWidth}px` }}
            >
              {showValue && (
                <div className="bar-value">{value}</div>
              )}
              <div
                className={getBarClass(index)}
                style={{ height: `${getBarHeight(value)}%` }}
                title={`Index ${index}: ${value}`}
              >
                {!showValue && displayArray.length <= 50 && (
                  <span className="bar-inline-value">{value}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="sorting-legend">
        <div className="legend-item">
          <div className="legend-color legend-default"></div>
          <span>Default</span>
        </div>
        <div className="legend-item">
          <div className="legend-color legend-comparing"></div>
          <span>Comparing</span>
        </div>
        <div className="legend-item">
          <div className="legend-color legend-swapping"></div>
          <span>Swapping</span>
        </div>
        <div className="legend-item">
          <div className="legend-color legend-sorted"></div>
          <span>Sorted</span>
        </div>
        <div className="legend-item">
          <div className="legend-color legend-pivot"></div>
          <span>Pivot</span>
        </div>
        <div className="legend-item">
          <div className="legend-color legend-auxiliary"></div>
          <span>Auxiliary</span>
        </div>
      </div>

      {/* Current Step Info */}
      {trace && currentStep < trace.length && trace[currentStep] && (
        <div className="sorting-step-info">
          <div className="step-badge">Step {currentStep + 1} / {trace.length}</div>
          <div className="step-description">
            {trace[currentStep].type === 'compare' && (
              <span>🔍 Comparing indices <strong>{trace[currentStep].indices.join(', ')}</strong></span>
            )}
            {trace[currentStep].type === 'swap' && (
              <span>🔄 Swapping indices <strong>{trace[currentStep].indices[0]}</strong> ↔ <strong>{trace[currentStep].indices[1]}</strong></span>
            )}
            {trace[currentStep].type === 'sorted' && (
              <span>✅ Index <strong>{trace[currentStep].index}</strong> is in final position</span>
            )}
            {trace[currentStep].type === 'pivot' && (
              <span>📍 Selected pivot: index <strong>{trace[currentStep].index}</strong></span>
            )}
            {trace[currentStep].type === 'auxiliary' && (
              <span>📋 Using auxiliary array for indices <strong>{trace[currentStep].indices.join(', ')}</strong></span>
            )}
            {trace[currentStep].type === 'write' && (
              <span>✏️ Writing value <strong>{trace[currentStep].value}</strong> to index <strong>{trace[currentStep].index}</strong></span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
