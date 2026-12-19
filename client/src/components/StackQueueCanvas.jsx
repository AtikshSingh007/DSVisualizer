import { useState, useMemo } from 'react';

/**
 * StackQueueCanvas - Visualizes stacks, queues, deques, and priority queues
 * Supports animated operations (push, pop, enqueue, dequeue)
 */
export default function StackQueueCanvas({ trace, currentStep, structure, structureType = 'stack' }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Get element state based on current trace step
  const getElementState = (index) => {
    if (!trace || currentStep < 0 || currentStep >= trace.length) {
      return 'default';
    }

    const step = trace[currentStep];
    
    if (!step) return 'default';

    // Check for push/enqueue operations (inserting)
    if ((step.type === 'push' || step.type === 'enqueue' || step.type === 'insert') && step.index === index) {
      return 'inserting';
    }

    // Check for pop/dequeue operations (removing)
    if ((step.type === 'pop' || step.type === 'dequeue' || step.type === 'remove') && step.index === index) {
      return 'removing';
    }

    // Check for peek/front/rear access (active)
    if ((step.type === 'peek' || step.type === 'front' || step.type === 'rear' || step.type === 'access') && step.index === index) {
      return 'active';
    }

    // Check for special markers (front/rear indicators)
    if (structureType === 'queue' || structureType === 'deque') {
      if (index === 0 && step.type !== 'dequeue') {
        return 'front';
      }
      if (index === structure.length - 1 && step.type !== 'dequeue') {
        return 'rear';
      }
    }

    return 'default';
  };

  // Get color based on state
  const getElementColor = (state) => {
    switch (state) {
      case 'inserting':
        return '#34d399'; // success green
      case 'removing':
        return '#f472b6'; // secondary pink
      case 'active':
        return '#fbbf24'; // warning yellow
      case 'front':
      case 'rear':
        return '#38bdf8'; // tertiary blue
      case 'default':
      default:
        return '#8b5cf6'; // primary purple
    }
  };

  // Get current step description
  const getCurrentStepDescription = () => {
    if (!trace || currentStep < 0 || currentStep >= trace.length) return null;
    
    const step = trace[currentStep];
    
    if (!step) return null;

    if (step.type === 'push') {
      return `➕ Push: ${step.value}`;
    }
    if (step.type === 'pop') {
      return `➖ Pop: ${step.value}`;
    }
    if (step.type === 'enqueue') {
      return `➕ Enqueue: ${step.value}`;
    }
    if (step.type === 'dequeue') {
      return `➖ Dequeue: ${step.value}`;
    }
    if (step.type === 'peek') {
      return `👁️ Peek: ${step.value}`;
    }
    if (step.type === 'front') {
      return `👁️ Front: ${step.value}`;
    }
    if (step.type === 'rear') {
      return `👁️ Rear: ${step.value}`;
    }
    if (step.type === 'insert') {
      return `➕ Insert: ${step.value} (priority: ${step.priority || 'N/A'})`;
    }
    if (step.type === 'remove') {
      return `➖ Remove: ${step.value}`;
    }
    
    return step.description || 'Processing...';
  };

  // Empty state check
  if (!structure || structure.length === 0) {
    const emptyIcons = {
      stack: '📚',
      queue: '🚶',
      deque: '↔️',
      priorityQueue: '🎯'
    };

    const emptyDescriptions = {
      stack: 'Stack is empty',
      queue: 'Queue is empty',
      deque: 'Deque is empty',
      priorityQueue: 'Priority Queue is empty'
    };

    const emptyHints = {
      stack: 'Push elements to see them stack up (Last In, First Out)',
      queue: 'Enqueue elements to see them line up (First In, First Out)',
      deque: 'Add elements from either end (Double-Ended Queue)',
      priorityQueue: 'Insert elements with priorities to see the heap structure'
    };

    return (
      <div className="empty-state" style={{ height: '500px' }}>
        <div className="empty-icon">{emptyIcons[structureType] || '📦'}</div>
        <h3>{emptyDescriptions[structureType] || 'No data to display'}</h3>
        <p>{emptyHints[structureType] || 'Run the visualization to see the data structure in action.'}</p>
      </div>
    );
  }

  // Render Stack (vertical layout)
  if (structureType === 'stack') {
    return (
      <div className="stack-queue-canvas-container">
        <div className="stack-container">
          <div className="structure-label">
            <span className="label-text">Top</span>
            <span className="label-arrow">↓</span>
          </div>
          
          <div className="stack-elements">
            {[...structure].reverse().map((element, reverseIndex) => {
              const index = structure.length - 1 - reverseIndex;
              const state = getElementState(index);
              const isHovered = hoveredIndex === index;
              const color = getElementColor(state);

              return (
                <div
                  key={`stack-${index}`}
                  className={`stack-element state-${state}`}
                  style={{
                    animationDelay: `${reverseIndex * 0.05}s`,
                    '--element-color': color
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div 
                    className={`element-box ${isHovered ? 'hovered' : ''}`}
                    style={{
                      backgroundColor: color,
                      boxShadow: state !== 'default' || isHovered ? `0 0 20px ${color}40` : 'none'
                    }}
                  >
                    <span className="element-value">{element}</span>
                    <span className="element-index">[{index}]</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="structure-label bottom">
            <span className="label-arrow">↑</span>
            <span className="label-text">Bottom</span>
          </div>
        </div>

        {/* Step information overlay */}
        {trace && currentStep >= 0 && currentStep < trace.length && (
          <div className="graph-step-info">
            <div className="step-badge">
              Step {currentStep + 1} / {trace.length}
            </div>
            <div className="step-description">
              {getCurrentStepDescription()}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Render Queue (horizontal layout)
  if (structureType === 'queue') {
    return (
      <div className="stack-queue-canvas-container">
        <div className="queue-container">
          <div className="structure-label left">
            <span className="label-text">Front</span>
            <span className="label-arrow">→</span>
          </div>

          <div className="queue-elements">
            {structure.map((element, index) => {
              const state = getElementState(index);
              const isHovered = hoveredIndex === index;
              const color = getElementColor(state);
              const isFront = index === 0;
              const isRear = index === structure.length - 1;

              return (
                <div
                  key={`queue-${index}`}
                  className={`queue-element state-${state}`}
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    '--element-color': color
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div 
                    className={`element-box ${isHovered ? 'hovered' : ''}`}
                    style={{
                      backgroundColor: color,
                      boxShadow: state !== 'default' || isHovered ? `0 0 20px ${color}40` : 'none',
                      borderColor: isFront || isRear ? '#38bdf8' : 'transparent'
                    }}
                  >
                    <span className="element-value">{element}</span>
                    <span className="element-index">[{index}]</span>
                    {isFront && <span className="position-marker front-marker">F</span>}
                    {isRear && <span className="position-marker rear-marker">R</span>}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="structure-label right">
            <span className="label-arrow">←</span>
            <span className="label-text">Rear</span>
          </div>
        </div>

        {/* Step information overlay */}
        {trace && currentStep >= 0 && currentStep < trace.length && (
          <div className="graph-step-info">
            <div className="step-badge">
              Step {currentStep + 1} / {trace.length}
            </div>
            <div className="step-description">
              {getCurrentStepDescription()}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Render Deque (horizontal with arrows on both ends)
  if (structureType === 'deque') {
    return (
      <div className="stack-queue-canvas-container">
        <div className="deque-container">
          <div className="structure-label left">
            <span className="label-arrow bidirectional">⇄</span>
            <span className="label-text">Front</span>
          </div>

          <div className="deque-elements">
            {structure.map((element, index) => {
              const state = getElementState(index);
              const isHovered = hoveredIndex === index;
              const color = getElementColor(state);
              const isFront = index === 0;
              const isRear = index === structure.length - 1;

              return (
                <div
                  key={`deque-${index}`}
                  className={`deque-element state-${state}`}
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    '--element-color': color
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div 
                    className={`element-box ${isHovered ? 'hovered' : ''}`}
                    style={{
                      backgroundColor: color,
                      boxShadow: state !== 'default' || isHovered ? `0 0 20px ${color}40` : 'none',
                      borderColor: isFront || isRear ? '#38bdf8' : 'transparent'
                    }}
                  >
                    <span className="element-value">{element}</span>
                    <span className="element-index">[{index}]</span>
                    {isFront && <span className="position-marker front-marker">F</span>}
                    {isRear && <span className="position-marker rear-marker">R</span>}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="structure-label right">
            <span className="label-text">Rear</span>
            <span className="label-arrow bidirectional">⇄</span>
          </div>
        </div>

        {/* Step information overlay */}
        {trace && currentStep >= 0 && currentStep < trace.length && (
          <div className="graph-step-info">
            <div className="step-badge">
              Step {currentStep + 1} / {trace.length}
            </div>
            <div className="step-description">
              {getCurrentStepDescription()}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Render Priority Queue (array view with parent-child relationship indicators)
  if (structureType === 'priorityQueue') {
    return (
      <div className="stack-queue-canvas-container">
        <div className="priority-queue-container">
          <div className="structure-label top">
            <span className="label-text">Priority Queue (Min-Heap)</span>
          </div>

          <div className="priority-queue-elements">
            {structure.map((element, index) => {
              const state = getElementState(index);
              const isHovered = hoveredIndex === index;
              const color = getElementColor(state);
              const isRoot = index === 0;
              
              // Calculate heap relationships
              const parentIndex = index > 0 ? Math.floor((index - 1) / 2) : null;
              const leftChild = 2 * index + 1;
              const rightChild = 2 * index + 2;
              const hasLeft = leftChild < structure.length;
              const hasRight = rightChild < structure.length;

              return (
                <div
                  key={`pq-${index}`}
                  className={`priority-queue-element state-${state} ${isRoot ? 'root' : ''}`}
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    '--element-color': color
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div 
                    className={`element-box ${isHovered ? 'hovered' : ''}`}
                    style={{
                      backgroundColor: color,
                      boxShadow: state !== 'default' || isHovered ? `0 0 20px ${color}40` : 'none',
                      borderColor: isRoot ? '#fbbf24' : 'transparent'
                    }}
                  >
                    <span className="element-value">{element.value !== undefined ? element.value : element}</span>
                    {element.priority !== undefined && (
                      <span className="element-priority">p:{element.priority}</span>
                    )}
                    <span className="element-index">[{index}]</span>
                    {isRoot && <span className="position-marker root-marker">ROOT</span>}
                  </div>
                  
                  {/* Heap relationship indicators */}
                  {isHovered && (
                    <div className="heap-info">
                      {parentIndex !== null && (
                        <div className="heap-relation">↑ Parent: [{parentIndex}]</div>
                      )}
                      {(hasLeft || hasRight) && (
                        <div className="heap-relation">
                          ↓ Children: 
                          {hasLeft && ` [${leftChild}]`}
                          {hasRight && ` [${rightChild}]`}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="heap-legend">
            <div className="legend-item">
              <span className="legend-icon">📊</span>
              <span>Array representation: parent at [i], children at [2i+1] and [2i+2]</span>
            </div>
          </div>
        </div>

        {/* Step information overlay */}
        {trace && currentStep >= 0 && currentStep < trace.length && (
          <div className="graph-step-info">
            <div className="step-badge">
              Step {currentStep + 1} / {trace.length}
            </div>
            <div className="step-description">
              {getCurrentStepDescription()}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Fallback for unknown structure types
  return (
    <div className="empty-state" style={{ height: '500px' }}>
      <div className="empty-icon">❓</div>
      <h3>Unknown Structure Type</h3>
      <p>Structure type "{structureType}" is not supported.</p>
    </div>
  );
}
