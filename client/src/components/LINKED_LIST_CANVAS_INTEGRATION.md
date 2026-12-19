# LinkedListCanvas Integration Guide

This guide shows how to integrate LinkedListCanvas with LinkedListPage and the linkedListTracer engine.

## Basic Integration

### Step 1: Import the Component

```jsx
import LinkedListCanvas from '../components/LinkedListCanvas';
```

### Step 2: Set Up State in LinkedListPage

```jsx
export default function LinkedListPage() {
  const [trace, setTrace] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [head, setHead] = useState(null);
  const [listType, setListType] = useState('singly');
  
  // ... other state
}
```

### Step 3: Execute Algorithm with Tracer

```jsx
import { createLinkedListTracer } from '../engine/linkedListTracer';

function handleRun() {
  try {
    // Create tracer
    const tracer = createLinkedListTracer();
    
    // Execute user code or algorithm
    const result = tracer.execute(code, { 
      values: [1, 2, 3, 4, 5],
      listType: listType 
    });
    
    // Get trace and head from tracer
    const executionTrace = tracer.getTrace();
    const listHead = tracer.getHead();
    
    // Update state
    setTrace(executionTrace);
    setHead(listHead);
    setCurrentStep(0);
    
  } catch (error) {
    console.error('Execution error:', error);
  }
}
```

### Step 4: Render the Canvas

```jsx
return (
  <div className="linked-list-page">
    {/* Code editor and controls */}
    <CodeEditor code={code} onChange={setCode} />
    <button onClick={handleRun}>Run</button>
    
    {/* Canvas */}
    <div className="visualization-area">
      <LinkedListCanvas
        trace={trace}
        currentStep={currentStep}
        head={head}
        listType={listType}
      />
    </div>
    
    {/* Step controls */}
    <StepControls
      currentStep={currentStep}
      totalSteps={trace.length}
      onStepChange={setCurrentStep}
    />
  </div>
);
```

## Advanced Integration

### With Auto-Play

```jsx
function LinkedListPageWithAutoPlay() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(1000); // ms per step
  
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= trace.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, playSpeed);
    
    return () => clearInterval(interval);
  }, [isPlaying, playSpeed, trace.length]);
  
  return (
    <div>
      <LinkedListCanvas {...props} />
      
      <div className="playback-controls">
        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <input
          type="range"
          min="100"
          max="2000"
          value={playSpeed}
          onChange={(e) => setPlaySpeed(Number(e.target.value))}
        />
      </div>
    </div>
  );
}
```

### With Problem Selection

```jsx
function LinkedListPageWithProblems() {
  const [selectedProblem, setSelectedProblem] = useState(null);
  
  const problems = [
    {
      id: 'insert-at-head',
      title: 'Insert at Head',
      listType: 'singly',
      code: `function solve(inputs, createList, insertAtHead) {
        const { values } = inputs;
        createList(values);
        insertAtHead(10);
      }`
    },
    {
      id: 'reverse-list',
      title: 'Reverse List',
      listType: 'singly',
      code: `function solve(inputs, createList, reverse) {
        const { values } = inputs;
        createList(values);
        reverse();
      }`
    }
  ];
  
  function handleProblemSelect(problem) {
    setSelectedProblem(problem);
    setCode(problem.code);
    setListType(problem.listType);
    // Clear visualization
    setTrace([]);
    setHead(null);
    setCurrentStep(0);
  }
  
  return (
    <div>
      <div className="problem-selector">
        {problems.map(p => (
          <button key={p.id} onClick={() => handleProblemSelect(p)}>
            {p.title}
          </button>
        ))}
      </div>
      
      <LinkedListCanvas
        trace={trace}
        currentStep={currentStep}
        head={head}
        listType={listType}
      />
    </div>
  );
}
```

### With List Type Switcher

```jsx
function LinkedListPageWithTypeSwitcher() {
  const listTypes = [
    { id: 'singly', label: 'Singly Linked List', icon: '→' },
    { id: 'doubly', label: 'Doubly Linked List', icon: '⇄' },
    { id: 'circular', label: 'Circular Linked List', icon: '↻' }
  ];
  
  function handleTypeChange(newType) {
    setListType(newType);
    // Re-run with new type if already executed
    if (head) {
      handleRun(); // Re-execute with new list type
    }
  }
  
  return (
    <div>
      <div className="list-type-selector">
        {listTypes.map(type => (
          <button
            key={type.id}
            className={listType === type.id ? 'active' : ''}
            onClick={() => handleTypeChange(type.id)}
          >
            <span className="icon">{type.icon}</span>
            <span className="label">{type.label}</span>
          </button>
        ))}
      </div>
      
      <LinkedListCanvas
        trace={trace}
        currentStep={currentStep}
        head={head}
        listType={listType}
      />
    </div>
  );
}
```

### With Custom Operations

```jsx
function LinkedListPageWithOperations() {
  function createCustomList(values) {
    const tracer = createLinkedListTracer();
    const head = tracer.createList(values, listType);
    setTrace(tracer.getTrace());
    setHead(head);
    return tracer;
  }
  
  function insertAtHead(value) {
    if (!head) return;
    
    const tracer = createLinkedListTracer();
    tracer.startTracing();
    const newHead = tracer.insertAtHead(head, value, listType);
    
    setTrace(prevTrace => [...prevTrace, ...tracer.getTrace()]);
    setHead(newHead);
  }
  
  function search(value) {
    if (!head) return;
    
    const tracer = createLinkedListTracer();
    tracer.startTracing();
    tracer.search(head, value, listType);
    
    setTrace(prevTrace => [...prevTrace, ...tracer.getTrace()]);
  }
  
  return (
    <div>
      <div className="operations">
        <button onClick={() => createCustomList([1, 2, 3, 4, 5])}>
          Create List
        </button>
        <button onClick={() => insertAtHead(10)}>
          Insert at Head
        </button>
        <button onClick={() => search(3)}>
          Search for 3
        </button>
      </div>
      
      <LinkedListCanvas
        trace={trace}
        currentStep={currentStep}
        head={head}
        listType={listType}
      />
    </div>
  );
}
```

## Complete Example

Here's a complete, working example:

```jsx
import { useState } from 'react';
import LinkedListCanvas from '../components/LinkedListCanvas';
import { createLinkedListTracer } from '../engine/linkedListTracer';
import CodeEditor from '../components/CodeEditor';
import StepControls from '../components/StepControls';

const DEFAULT_CODE = `function solve(inputs, createList, insertAtHead, search) {
  const { values } = inputs;
  
  // Create list from values
  createList(values);
  
  // Insert new node at head
  insertAtHead(10);
  
  // Search for a value
  search(values[0]);
  
  return {};
}`;

export default function LinkedListPage() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [trace, setTrace] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [head, setHead] = useState(null);
  const [listType, setListType] = useState('singly');
  const [error, setError] = useState(null);
  
  function handleRun() {
    setError(null);
    
    try {
      const tracer = createLinkedListTracer();
      
      const inputs = {
        values: [1, 2, 3, 4, 5],
        listType: listType
      };
      
      // Execute user code
      const result = tracer.execute(code, inputs);
      
      // Get results
      const executionTrace = tracer.getTrace();
      const listHead = tracer.getHead();
      
      // Update state
      setTrace(executionTrace);
      setHead(listHead);
      setCurrentStep(0);
      
    } catch (err) {
      setError(err.message);
      console.error('Execution error:', err);
    }
  }
  
  return (
    <div className="linked-list-page">
      <header>
        <h1>Linked List Visualizer</h1>
        <div className="list-type-selector">
          <button
            className={listType === 'singly' ? 'active' : ''}
            onClick={() => setListType('singly')}
          >
            → Singly
          </button>
          <button
            className={listType === 'doubly' ? 'active' : ''}
            onClick={() => setListType('doubly')}
          >
            ⇄ Doubly
          </button>
          <button
            className={listType === 'circular' ? 'active' : ''}
            onClick={() => setListType('circular')}
          >
            ↻ Circular
          </button>
        </div>
      </header>
      
      <div className="editor-section">
        <CodeEditor
          code={code}
          onChange={setCode}
          language="javascript"
        />
        <button className="run-button" onClick={handleRun}>
          Run Visualization
        </button>
      </div>
      
      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      <div className="visualization-section">
        <LinkedListCanvas
          trace={trace}
          currentStep={currentStep}
          head={head}
          listType={listType}
        />
      </div>
      
      {trace.length > 0 && (
        <div className="controls-section">
          <StepControls
            currentStep={currentStep}
            totalSteps={trace.length}
            onStepChange={setCurrentStep}
            onReset={() => setCurrentStep(0)}
            onPlayPause={() => {/* implement auto-play */}}
          />
        </div>
      )}
    </div>
  );
}
```

## Styling Example

```css
.linked-list-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
}

.list-type-selector {
  display: flex;
  gap: 10px;
}

.list-type-selector button {
  padding: 8px 16px;
  border: 2px solid #e5e7eb;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.list-type-selector button.active {
  border-color: #8b5cf6;
  background: #f3e8ff;
  color: #8b5cf6;
  font-weight: bold;
}

.visualization-section {
  min-height: 500px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  background: #f9fafb;
}

.error-message {
  padding: 12px;
  background: #fee;
  border: 1px solid #fcc;
  border-radius: 8px;
  color: #c00;
}
```

## Tips

1. **Always clear visualization state** when switching problems or list types
2. **Handle errors gracefully** - wrap tracer execution in try-catch
3. **Provide visual feedback** during execution
4. **Reset currentStep to 0** when new trace is loaded
5. **Use memoization** for expensive computations
6. **Test with different list sizes** - small (3 nodes) and large (10+ nodes)
7. **Provide keyboard shortcuts** for step navigation (arrow keys)
8. **Add tooltips** to help users understand operations

## Common Issues

### Issue: Canvas not updating after code execution
**Solution**: Ensure you're calling setHead() with the new head reference

### Issue: Circular list causing infinite loop
**Solution**: The component has built-in protection (max 50 nodes), but ensure your tracer properly detects cycles

### Issue: Animations not playing
**Solution**: Check that CSS animations are defined and not disabled

### Issue: Hover not working
**Solution**: Ensure SVG has proper event handlers and createSVGPoint is supported

## Next Steps

- Add keyboard navigation (arrow keys for step control)
- Implement auto-play with speed control
- Add export functionality (save trace as JSON)
- Add comparison mode (compare two algorithms)
- Add performance metrics display
- Add code highlighting synchronized with trace steps
