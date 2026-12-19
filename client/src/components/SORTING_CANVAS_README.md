# SortingCanvas Component

A React component for visualizing sorting algorithms with animated bar charts and real-time state tracking.

## Features

- **Bar Chart Visualization**: Displays array elements as proportional-height bars
- **6 Color-Coded States**: 
  - Default (gray) - unprocessed elements
  - Comparing (yellow) - elements being compared
  - Swapping (pink) - elements being swapped
  - Sorted (green) - elements in final position
  - Pivot (blue) - pivot element (QuickSort)
  - Auxiliary (purple) - auxiliary array elements (MergeSort)
- **Stats Panel**: Real-time display of comparisons, swaps, array accesses, and complexity
- **Step Information**: Detailed description of current operation
- **Legend**: Visual guide for all bar states
- **Empty State**: User-friendly message when no data is available
- **Responsive Design**: Adapts to arrays of different sizes (1-100+ elements)
- **Smooth Animations**: CSS transitions for height and color changes

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `trace` | Array | Yes | Array of operation traces from sortingTracer.js |
| `currentStep` | Number | Yes | Current playback position (0-based index) |
| `stats` | Object | Yes | Statistics object with `comparisons`, `swaps`, `arrayAccesses` |
| `complexity` | Object | No | Complexity information with `time` and `space` properties |

## Trace Format

The component expects trace items with the following structure:

```javascript
{
  type: 'compare' | 'swap' | 'sorted' | 'pivot' | 'auxiliary' | 'write' | 'init' | 'complete',
  arraySnapshot: [1, 2, 3, ...],  // Current array state
  indices: [0, 1],                // Affected indices (for compare, swap, auxiliary)
  index: 0,                       // Single affected index (for sorted, pivot, write)
  value: 5,                       // Value (for sorted, pivot, write)
  values: [5, 2],                 // Values (for compare, swap)
  step: 0,                        // Step number
  timestamp: 1234567890           // Timestamp
}
```

## Usage

### Basic Usage

```javascript
import SortingCanvas from '../components/SortingCanvas';

function SortingPage() {
  const [trace, setTrace] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });

  return (
    <SortingCanvas 
      trace={trace}
      currentStep={currentStep}
      stats={stats}
    />
  );
}
```

### With Complexity Information

```javascript
<SortingCanvas 
  trace={trace}
  currentStep={currentStep}
  stats={stats}
  complexity={{
    time: 'O(n²)',
    space: 'O(1)'
  }}
/>
```

## Integration with sortingTracer.js

The component is designed to work seamlessly with the sortingTracer engine:

```javascript
import createSortingTracer from '../engine/sortingTracer';

const tracer = createSortingTracer();
const result = tracer.execute(userCode, { array: [5, 2, 8, 1, 9] });

if (result.success) {
  setTrace(result.trace);
  setStats(result.stats);
  // Start playback
}
```

## Styling

The component uses CSS modules defined in `SortingCanvas.css` with the following key features:

- Glass morphism effects with backdrop blur
- Gradient backgrounds for bars
- Smooth transitions (250ms ease)
- Pulse and glow animations for active states
- Responsive grid layout
- CSS variables for consistent theming

### Color Scheme

Colors are defined using CSS variables from `index.css`:

- `--accent-primary` (#8b5cf6): Sorted state, stats
- `--accent-secondary` (#f472b6): Swapping state
- `--accent-tertiary` (#38bdf8): Pivot state, complexity info
- `--accent-success` (#34d399): Sorted state
- `--accent-warning` (#fbbf24): Comparing state

## Responsive Behavior

### Small Arrays (1-30 elements)
- Values displayed above bars
- Bar width: 20-80px
- 4px gap between bars

### Medium Arrays (31-50 elements)
- Values displayed inside bars
- Bar width: 20-80px
- 4px gap between bars

### Large Arrays (51+ elements)
- No value labels
- Bar width: auto (fills space)
- 1px gap between bars
- Horizontal scrolling if needed

## Performance

- Component re-renders only when `trace` or `currentStep` changes
- Uses CSS transitions instead of JavaScript animations for better performance
- Efficient state management with single useEffect hook
- Suitable for arrays up to 100+ elements

## Accessibility

- Tooltips on bars show index and value
- Color-blind friendly color palette with distinct hues
- Legend provides visual reference for all states
- Semantic HTML structure
- Text descriptions for each operation type

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires support for:
- CSS Grid
- CSS Variables
- CSS Transitions
- ES6+ JavaScript

## File Structure

```
client/src/components/
├── SortingCanvas.jsx           # Main component
├── SortingCanvas.css           # Component styles
├── SORTING_CANVAS_README.md    # This file
└── SORTING_CANVAS_TEST.md      # Manual testing guide
```

## Related Components

- `StepControls.jsx`: Playback controls for stepping through trace
- `CodeEditor.jsx`: Code editor for writing sorting algorithms
- `InputPanel.jsx`: Input fields for array configuration

## Related Engines

- `sortingTracer.js`: Execution tracer that generates trace data
- `sortingProblems.js`: Pre-built sorting algorithm problems

## Example: Complete Sorting Visualization

```javascript
import { useState, useEffect } from 'react';
import SortingCanvas from '../components/SortingCanvas';
import StepControls from '../components/StepControls';
import createSortingTracer from '../engine/sortingTracer';

function SortingDemo() {
  const [trace, setTrace] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });

  // Execute sorting algorithm
  const runSort = () => {
    const tracer = createSortingTracer();
    const code = `
      function solve(arr, inputs, compare, swap, markSorted) {
        const n = arr.length;
        for (let i = 0; i < n - 1; i++) {
          for (let j = 0; j < n - i - 1; j++) {
            compare(arr, j, j + 1);
            if (arr[j] > arr[j + 1]) {
              swap(arr, j, j + 1);
            }
          }
          markSorted(n - i - 1);
        }
        markSorted(0);
        return arr;
      }
    `;
    
    const result = tracer.execute(code, { array: [5, 2, 8, 1, 9, 3] });
    
    if (result.success) {
      setTrace(result.trace);
      setStats(result.stats);
      setCurrentStep(0);
    }
  };

  // Playback timer
  useEffect(() => {
    let timer;
    if (isPlaying && currentStep < trace.length - 1) {
      timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, speed);
    } else if (currentStep >= trace.length - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, trace.length, speed]);

  return (
    <div>
      <button onClick={runSort}>Run Bubble Sort</button>
      
      <StepControls
        currentStep={currentStep}
        totalSteps={trace.length}
        isPlaying={isPlaying}
        speed={speed}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onStepForward={() => setCurrentStep(prev => Math.min(prev + 1, trace.length - 1))}
        onStepBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
        onReset={() => setCurrentStep(0)}
        onSpeedChange={setSpeed}
        onRunAll={runSort}
      />
      
      <SortingCanvas
        trace={trace}
        currentStep={currentStep}
        stats={stats}
        complexity={{
          time: 'O(n²)',
          space: 'O(1)'
        }}
      />
    </div>
  );
}
```

## Future Enhancements

Potential improvements for future versions:

- [ ] Sound effects for comparisons and swaps
- [ ] Export visualization as GIF/video
- [ ] Comparison mode (side-by-side algorithms)
- [ ] Custom color themes
- [ ] Touch/swipe gestures for mobile
- [ ] Keyboard shortcuts for playback control
- [ ] Zoom and pan for large arrays
- [ ] Annotation support for educational notes
- [ ] Save/load visualization states
- [ ] Performance profiling overlay

## License

Part of the DSVisualizer project.
