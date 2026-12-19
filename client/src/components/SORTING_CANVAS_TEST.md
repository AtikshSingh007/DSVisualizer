# SortingCanvas Component - Manual Testing Guide

## Component Overview

The `SortingCanvas` component visualizes sorting algorithms using animated bar charts with real-time state tracking.

## Features

1. **Bar Chart Visualization**: Displays array elements as bars with heights proportional to values
2. **Color-Coded States**: Different colors for comparing, swapping, sorted, pivot, and auxiliary states
3. **Stats Panel**: Shows comparisons, swaps, array accesses, and complexity
4. **Step Information**: Displays current operation details
5. **Legend**: Visual guide for bar state colors
6. **Empty State**: Friendly message when no data is available
7. **Responsive Design**: Adapts to different array sizes (small, medium, large)

## Props

```javascript
{
  trace: Array,        // Array of operation traces from sortingTracer
  currentStep: Number, // Current playback position
  stats: Object,       // { comparisons, swaps, arrayAccesses }
  complexity: Object   // { time, space } (optional)
}
```

## Testing Scenarios

### 1. Empty State
**Input:**
```javascript
<SortingCanvas trace={[]} currentStep={0} stats={{}} />
```

**Expected:**
- Shows empty state icon (📊)
- Displays "No Data to Visualize" message
- Shows helpful instruction text

### 2. Initial State (Small Array)
**Input:**
```javascript
const trace = [
  {
    type: 'init',
    arraySnapshot: [5, 2, 8, 1, 9, 3],
    step: 0,
    timestamp: Date.now()
  }
];

<SortingCanvas 
  trace={trace} 
  currentStep={0} 
  stats={{ comparisons: 0, swaps: 0, arrayAccesses: 0 }}
/>
```

**Expected:**
- Shows 6 bars with heights proportional to values
- All bars have default gray color
- Values displayed above bars
- Stats show 0 comparisons and 0 swaps

### 3. Compare Operation
**Input:**
```javascript
const trace = [
  {
    type: 'init',
    arraySnapshot: [5, 2, 8, 1, 9],
    step: 0
  },
  {
    type: 'compare',
    indices: [0, 1],
    values: [5, 2],
    result: 3,
    arraySnapshot: [5, 2, 8, 1, 9],
    step: 1
  }
];

<SortingCanvas 
  trace={trace} 
  currentStep={1} 
  stats={{ comparisons: 1, swaps: 0 }}
/>
```

**Expected:**
- Bars at indices 0 and 1 highlighted in yellow (comparing state)
- Stats show 1 comparison
- Step info shows: "🔍 Comparing indices 0, 1"
- Yellow glow/pulse animation on comparing bars

### 4. Swap Operation
**Input:**
```javascript
const trace = [
  {
    type: 'init',
    arraySnapshot: [5, 2, 8],
    step: 0
  },
  {
    type: 'swap',
    indices: [0, 1],
    values: [2, 5],
    arraySnapshot: [2, 5, 8],
    step: 1
  }
];

<SortingCanvas 
  trace={trace} 
  currentStep={1} 
  stats={{ comparisons: 1, swaps: 1 }}
/>
```

**Expected:**
- Bars at indices 0 and 1 highlighted in pink (swapping state)
- Array shows swapped values: [2, 5, 8]
- Stats show 1 swap
- Step info shows: "🔄 Swapping indices 0 ↔ 1"
- Swap pulse animation

### 5. Sorted State
**Input:**
```javascript
const trace = [
  {
    type: 'init',
    arraySnapshot: [3, 1, 2],
    step: 0
  },
  {
    type: 'sorted',
    index: 2,
    value: 3,
    arraySnapshot: [1, 2, 3],
    step: 1
  }
];

<SortingCanvas 
  trace={trace} 
  currentStep={1} 
  stats={{ comparisons: 2, swaps: 2 }}
/>
```

**Expected:**
- Bar at index 2 highlighted in green (sorted state)
- Step info shows: "✅ Index 2 is in final position"
- Sorted state persists in subsequent steps

### 6. Pivot State (QuickSort)
**Input:**
```javascript
const trace = [
  {
    type: 'init',
    arraySnapshot: [5, 2, 8, 1, 9],
    step: 0
  },
  {
    type: 'pivot',
    index: 2,
    value: 8,
    arraySnapshot: [5, 2, 8, 1, 9],
    step: 1
  }
];

<SortingCanvas 
  trace={trace} 
  currentStep={1} 
  stats={{ comparisons: 0, swaps: 0 }}
/>
```

**Expected:**
- Bar at index 2 highlighted in blue (pivot state)
- Step info shows: "📍 Selected pivot: index 2"
- Blue glow animation

### 7. Auxiliary Array (MergeSort)
**Input:**
```javascript
const trace = [
  {
    type: 'init',
    arraySnapshot: [5, 2, 8, 1],
    step: 0
  },
  {
    type: 'auxiliary',
    indices: [0, 1],
    values: [2, 5],
    arraySnapshot: [5, 2, 8, 1],
    step: 1
  }
];

<SortingCanvas 
  trace={trace} 
  currentStep={1} 
  stats={{ comparisons: 1, swaps: 0 }}
/>
```

**Expected:**
- Bars at indices 0 and 1 highlighted in purple (auxiliary state)
- Step info shows: "📋 Using auxiliary array for indices 0, 1"

### 8. Large Array (50+ elements)
**Input:**
```javascript
const largeArray = Array.from({ length: 100 }, () => Math.floor(Math.random() * 100));
const trace = [
  {
    type: 'init',
    arraySnapshot: largeArray,
    step: 0
  }
];

<SortingCanvas 
  trace={trace} 
  currentStep={0} 
  stats={{ comparisons: 0, swaps: 0 }}
/>
```

**Expected:**
- Bars are very thin with 1px gap
- No value labels displayed
- Bars still visible and distinguishable
- Scrollable container if needed

### 9. Complexity Display
**Input:**
```javascript
const trace = [
  {
    type: 'init',
    arraySnapshot: [5, 2, 8],
    step: 0
  }
];

const complexity = {
  time: 'O(n²)',
  space: 'O(1)'
};

<SortingCanvas 
  trace={trace} 
  currentStep={0} 
  stats={{ comparisons: 0, swaps: 0 }}
  complexity={complexity}
/>
```

**Expected:**
- Stats panel includes "Time Complexity: O(n²)"
- Stats panel includes "Space Complexity: O(1)"
- Complexity displayed with cyan color

### 10. Progressive Sorting Animation
**Input:**
```javascript
const trace = [
  { type: 'init', arraySnapshot: [5, 2, 8, 1], step: 0 },
  { type: 'compare', indices: [0, 1], arraySnapshot: [5, 2, 8, 1], step: 1 },
  { type: 'swap', indices: [0, 1], arraySnapshot: [2, 5, 8, 1], step: 2 },
  { type: 'compare', indices: [1, 2], arraySnapshot: [2, 5, 8, 1], step: 3 },
  { type: 'sorted', index: 3, arraySnapshot: [2, 5, 8, 1], step: 4 },
  { type: 'sorted', index: 2, arraySnapshot: [2, 5, 8, 1], step: 5 },
  { type: 'sorted', index: 1, arraySnapshot: [1, 2, 5, 8], step: 6 },
  { type: 'sorted', index: 0, arraySnapshot: [1, 2, 5, 8], step: 7 }
];

// Step through currentStep from 0 to 7
```

**Expected:**
- As currentStep increases, bars should animate smoothly
- Colors should transition with CSS transitions
- Sorted bars accumulate (once sorted, stay green)
- Step counter updates: "Step 1 / 8", "Step 2 / 8", etc.

## Visual Testing Checklist

- [ ] Empty state renders correctly
- [ ] Bars display with correct heights proportional to values
- [ ] Bar values display on top (small arrays) or inside (medium arrays)
- [ ] Comparing state: yellow bars with pulse animation
- [ ] Swapping state: pink bars with pulse animation
- [ ] Sorted state: green bars, cumulative across steps
- [ ] Pivot state: blue bars with glow
- [ ] Auxiliary state: purple bars
- [ ] Stats panel shows correct values
- [ ] Complexity info displays when provided
- [ ] Step info updates correctly for each operation type
- [ ] Legend displays all 6 state colors
- [ ] Responsive layout works on different screen sizes
- [ ] CSS transitions are smooth (250ms)
- [ ] Large arrays (50+) render with thin bars and proper spacing
- [ ] Hover effects work on bars

## Integration with SortingPage

The component should be integrated in `SortingPage.jsx` like this:

```javascript
import SortingCanvas from '../components/SortingCanvas';

// Inside render:
{trace.length > 0 && (
  <SortingCanvas
    trace={trace}
    currentStep={currentStep}
    stats={stats}
    complexity={currentProblem?.complexity}
  />
)}
```

## Browser Compatibility

Tested features:
- CSS Grid for bar layout
- CSS Variables
- CSS Transitions
- CSS Gradients
- Flexbox
- backdrop-filter (for glass morphism)

Should work on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Performance Notes

- Component re-renders only when `trace` or `currentStep` changes
- Uses React.memo not needed as props are always changing during playback
- For arrays > 100 elements, consider virtualizing or simplifying rendering
- CSS transitions are GPU-accelerated (transform, opacity)
