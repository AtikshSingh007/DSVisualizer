# Time Complexity Visualization System

A complete system for visualizing and understanding algorithm time complexity in real-time.

## 🎯 Overview

The Complexity Visualization System consists of 5 main components that work together to provide educational insights into algorithm performance:

1. **ComplexityGraph** - Real-time line chart showing actual vs theoretical operations
2. **ComplexityBadge** - Color-coded Big-O notation badges
3. **ComplexityModal** - Educational modals explaining complexity concepts
4. **ComplexityHelper** - Utility functions for complexity calculation and tracking
5. **ComplexityPanel** - Toggleable floating panel integrating all features

## 📦 Components

### 1. ComplexityGraph

Displays a Chart.js line graph comparing actual operations to theoretical complexity.

**Props:**
- `actualData` (Array<number>) - Operations at each step
- `complexity` (string) - Big-O notation (e.g., 'O(n²)')
- `inputSize` (number) - Input size (n)
- `algorithmName` (string) - Algorithm name
- `showTheoretical` (boolean) - Show theoretical curve

**Example:**
```jsx
<ComplexityGraph
  actualData={[0, 1, 3, 6, 10, 15]}
  complexity="O(n²)"
  inputSize={10}
  algorithmName="Bubble Sort"
  showTheoretical={true}
/>
```

### 2. ComplexityBadge

Shows Big-O notation with color coding:
- 🟢 Green: O(1), O(log n) - Excellent
- 🟡 Yellow: O(n), O(n log n) - Good
- 🟠 Orange: O(n²) - Moderate
- 🔴 Red: O(n³), O(2^n), O(n!) - Poor

**Props:**
- `complexity` (string) - Big-O notation
- `showLabel` (boolean) - Show "Time Complexity:" label
- `onClick` (function) - Click handler (opens modal)
- `size` (string) - 'small', 'medium', 'large'

**Example:**
```jsx
<ComplexityBadge
  complexity="O(n log n)"
  showLabel={true}
  onClick={() => setModalOpen(true)}
  size="large"
/>
```

**ComplexityBadgeGroup:**
```jsx
<ComplexityBadgeGroup
  timeComplexity="O(n log n)"
  spaceComplexity="O(n)"
  onTimeClick={handleTimeClick}
  onSpaceClick={handleSpaceClick}
/>
```

### 3. ComplexityModal

Educational modal with:
- Complexity description
- Growth pattern visualization (SVG curve)
- Real-world examples
- Common algorithms
- Performance rating

**Props:**
- `isOpen` (boolean) - Modal visibility
- `onClose` (function) - Close handler
- `complexity` (string) - Big-O to explain

**Example:**
```jsx
<ComplexityModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  complexity="O(n²)"
/>
```

**Supported Complexities:**
- O(1) - Constant
- O(log n) - Logarithmic
- O(n) - Linear
- O(n log n) - Linearithmic
- O(n²) - Quadratic
- O(n³) - Cubic
- O(2^n) - Exponential

### 4. ComplexityHelper

Utility module with:
- `ComplexityTracker` class - Real-time operation tracking
- `calculateTheoreticalComplexity()` - Calculate theoretical ops
- `inferComplexity()` - Infer Big-O from data
- `getAlgorithmComplexity()` - Get algorithm metadata
- `formatOperationCount()` - Format large numbers

**ComplexityTracker Usage:**
```javascript
import { ComplexityTracker } from './engine/complexityHelper';

const tracker = new ComplexityTracker('Quick Sort', 'O(n log n)');
tracker.initialize(inputSize);

// During algorithm execution:
tracker.recordOperation(1); // Count an operation
tracker.snapshot();         // Take snapshot at each step

// Get final data:
const data = tracker.getComplexityData();
// Returns: { actualData, complexity, inputSize, algorithmName, totalOperations }
```

**Get Algorithm Complexity:**
```javascript
import { getAlgorithmComplexity } from './engine/complexityHelper';

const complexity = getAlgorithmComplexity('bubble-sort');
// Returns: { time: 'O(n²)', space: 'O(1)', bestCase: 'O(n)', worstCase: 'O(n²)' }
```

### 5. ComplexityPanel

Floating panel that combines all features:
- Complexity graph
- Quick stats
- Badge with modal trigger
- Toggle visibility
- Saves preference to localStorage

**Props:**
- `complexityData` (object) - Data from ComplexityTracker
- `defaultVisible` (boolean) - Initial visibility
- `position` (string) - 'right', 'left', 'bottom'

**Example:**
```jsx
<ComplexityPanel
  complexityData={result.complexityData}
  defaultVisible={true}
  position="right"
/>
```

## 🔧 Integration Guide

### Step 1: Update Your Tracer

The sortingTracer has been updated with complexity tracking. For other tracers:

```javascript
import { ComplexityTracker } from './complexityHelper';

export function createYourTracer() {
  let complexityTracker = null;
  
  function execute(code, inputs) {
    // Initialize tracker
    complexityTracker = new ComplexityTracker(
      inputs.algorithmName || 'Algorithm',
      inputs.complexity || 'O(n)'
    );
    complexityTracker.initialize(inputSize);
    
    // During execution:
    complexityTracker.recordOperation(1); // Count operations
    complexityTracker.snapshot();         // Snapshot at each step
    
    // Return complexity data:
    return {
      success: true,
      trace: [...trace],
      complexityData: complexityTracker.getComplexityData()
    };
  }
}
```

### Step 2: Add to Visualizer Page

```jsx
import ComplexityPanel from '../components/ComplexityPanel';
import { getAlgorithmComplexity } from '../engine/complexityHelper';

function SortingPage() {
  const [result, setResult] = useState(null);
  
  const runAlgorithm = () => {
    const tracer = createSortingTracer();
    const algorithmComplexity = getAlgorithmComplexity('bubble-sort');
    
    const result = tracer.execute(code, {
      array: [5, 2, 8, 1, 9],
      algorithmName: 'Bubble Sort',
      complexity: algorithmComplexity.time
    });
    
    setResult(result);
  };
  
  return (
    <div>
      {/* Your visualizer UI */}
      
      {/* Add complexity panel */}
      {result && (
        <ComplexityPanel
          complexityData={result.complexityData}
          defaultVisible={true}
          position="right"
        />
      )}
    </div>
  );
}
```

### Step 3: Add Badges to Algorithm Cards

```jsx
import ComplexityBadge from '../components/ComplexityBadge';
import { getAlgorithmComplexity } from '../engine/complexityHelper';

function AlgorithmCard({ algorithmId, name }) {
  const [modalOpen, setModalOpen] = useState(false);
  const complexity = getAlgorithmComplexity(algorithmId);
  
  return (
    <div className="card">
      <h3>{name}</h3>
      
      <ComplexityBadge
        complexity={complexity.time}
        onClick={() => setModalOpen(true)}
        size="medium"
      />
      
      <ComplexityModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        complexity={complexity.time}
      />
    </div>
  );
}
```

## 📊 Features

### Real-Time Tracking
- Operations counted automatically during execution
- Graph updates at each visualization step
- Smooth animations and transitions

### Educational Content
- Color-coded complexity badges
- Interactive modals with explanations
- Visual curve representations
- Real-world examples

### User Experience
- Toggleable panel (saves preference)
- Minimizable for compact view
- Responsive design (mobile-friendly)
- Keyboard accessible

### Comparison Support
- Show actual vs theoretical curves
- Compare different algorithms
- Infer complexity from data

## 🎨 Styling

All components use CSS variables from your theme:
- `--accent-primary` - Primary accent color
- `--accent-secondary` - Secondary accent color
- `--bg-secondary` - Background colors
- `--text-primary` - Text colors
- `--border-color` - Border colors

Custom complexity colors:
- `--complexity-excellent` - #10b981 (green)
- `--complexity-good` - #f59e0b (yellow)
- `--complexity-moderate` - #f97316 (orange)
- `--complexity-poor` - #ef4444 (red)

## 📱 Responsive Design

- **Desktop**: Floating side panel (400px width)
- **Tablet**: Smaller panel (350px width)
- **Mobile**: Full-width bottom sheet (70vh max)

## ♿ Accessibility

- Semantic HTML with ARIA labels
- Keyboard navigation support
- Focus indicators on all interactive elements
- Screen reader friendly
- Respects prefers-reduced-motion

## 🧪 Testing

The system has been tested with:
- Bubble Sort (O(n²))
- Quick Sort (O(n log n))
- Binary Search (O(log n))
- Linear Search (O(n))

To test with your algorithm:
1. Ensure tracer passes `algorithmName` and `complexity` in inputs
2. Verify `complexityData` is returned in result
3. Add `<ComplexityPanel>` to your page
4. Run algorithm and check panel appears

## 📝 Algorithm Complexity Database

The system includes pre-defined complexities for common algorithms:

**Sorting:**
- Bubble Sort: O(n²)
- Selection Sort: O(n²)
- Insertion Sort: O(n²)
- Merge Sort: O(n log n)
- Quick Sort: O(n log n)
- Heap Sort: O(n log n)

**Search:**
- Linear Search: O(n)
- Binary Search: O(log n)

**Graph:**
- BFS/DFS: O(V + E)
- Dijkstra: O((V + E) log V)

**Tree:**
- BST Insert/Search: O(log n)
- AVL Insert: O(log n)

Add more in `complexityHelper.js` → `getAlgorithmComplexity()`

## 🚀 Future Enhancements

Potential additions:
- Space complexity visualization
- Best/worst/average case comparison
- Animation speed control
- Export complexity data
- Complexity quiz challenges
- Multiple algorithm comparison

## 📚 References

- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/)
- [Chart.js Documentation](https://www.chartjs.org/)
- [Algorithm Complexity Guide](https://www.geeksforgeeks.org/understanding-time-complexity-simple-examples/)

## ✅ Completed Tasks

- ✅ Task 4.1: Create complexity graph component
- ✅ Task 4.2: Add complexity badge to visualizers
- ✅ Task 4.3: Build complexity explanation modal
- ✅ Task 4.4: Integrate complexity tracking in tracers
- ✅ Task 4.5: Add toggle for complexity panel

## 🎉 Summary

The Time Complexity Visualization System provides a complete solution for understanding algorithm performance. It combines real-time tracking, educational content, and intuitive UI to help users learn Big-O notation through interactive visualizations.

All components are production-ready, responsive, accessible, and integrated with the existing DSVisualizer theme system.
