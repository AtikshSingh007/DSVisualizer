# StackQueueCanvas Component

A React component for visualizing stack, queue, deque, and priority queue data structures with animated operations.

## Features

- **Multiple Data Structures**: Supports Stack, Queue, Deque, and Priority Queue
- **Animated Operations**: Smooth CSS animations for push/pop, enqueue/dequeue operations
- **Step-by-step Playback**: Navigate through operation traces
- **State Visualization**: Color-coded elements based on current operation
- **Empty State Handling**: Informative empty state displays for each structure type
- **Responsive Design**: Adapts to different screen sizes

## Usage

```jsx
import StackQueueCanvas from './components/StackQueueCanvas';

function MyComponent() {
  const structure = [10, 20, 30, 40];
  const trace = [
    { type: 'push', value: 10, index: 0 },
    { type: 'push', value: 20, index: 1 },
    { type: 'peek', value: 20, index: 1 }
  ];

  return (
    <StackQueueCanvas
      structure={structure}
      trace={trace}
      currentStep={1}
      structureType="stack"
    />
  );
}
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `structure` | Array | Yes | Current state of the data structure |
| `trace` | Array | Yes | Array of operation steps |
| `currentStep` | Number | Yes | Current playback position (0-indexed, -1 for no step) |
| `structureType` | String | No | Type: 'stack', 'queue', 'deque', 'priorityQueue' (default: 'stack') |

## Structure Types

### 1. Stack (LIFO - Last In, First Out)

**Visual**: Vertical stack with top indicator

**Structure Format**:
```javascript
structure = [10, 20, 30, 40, 50]
// Index 0 is bottom, last index is top
```

**Trace Operations**:
```javascript
{ type: 'push', value: 50, index: 4 }   // Push element
{ type: 'pop', value: 50, index: 4 }     // Pop element
{ type: 'peek', value: 50, index: 4 }    // Peek at top
```

### 2. Queue (FIFO - First In, First Out)

**Visual**: Horizontal row with front/rear indicators

**Structure Format**:
```javascript
structure = [100, 200, 300, 400]
// Index 0 is front, last index is rear
```

**Trace Operations**:
```javascript
{ type: 'enqueue', value: 400, index: 3 }  // Add to rear
{ type: 'dequeue', value: 100, index: 0 }  // Remove from front
{ type: 'front', value: 100, index: 0 }    // Peek at front
{ type: 'rear', value: 400, index: 3 }     // Peek at rear
```

### 3. Deque (Double-Ended Queue)

**Visual**: Horizontal row with bidirectional arrows on both ends

**Structure Format**:
```javascript
structure = [5, 10, 15, 20, 25]
```

**Trace Operations**:
```javascript
{ type: 'push', value: 5, index: 0, description: 'pushFront(5)' }
{ type: 'push', value: 25, index: 4, description: 'pushBack(25)' }
{ type: 'pop', value: 5, index: 0, description: 'popFront()' }
{ type: 'pop', value: 25, index: 4, description: 'popBack()' }
```

### 4. Priority Queue (Min-Heap)

**Visual**: Array representation with heap relationship indicators

**Structure Format**:
```javascript
structure = [
  { value: 1, priority: 1 },
  { value: 3, priority: 3 },
  { value: 5, priority: 5 }
]
// Can also be simple values: [1, 3, 5, 7, 9]
```

**Trace Operations**:
```javascript
{ type: 'insert', value: 2, priority: 2, index: 5 }
{ type: 'remove', value: 1, priority: 1, index: 0 }
{ type: 'access', value: 1, priority: 1, index: 0 }
```

## Element States

The component automatically colors elements based on their state:

| State | Color | Description |
|-------|-------|-------------|
| `default` | Purple (#8b5cf6) | Normal elements |
| `inserting` | Green (#34d399) | Element being added |
| `removing` | Pink (#f472b6) | Element being removed |
| `active` | Yellow (#fbbf24) | Element being accessed (peek) |
| `front/rear` | Blue (#38bdf8) | Queue/Deque markers |

## Animations

- **Stack Push**: Slide in from top with bounce
- **Stack Pop**: Fade out and slide up
- **Queue Enqueue**: Slide in from right with bounce
- **Queue Dequeue**: Fade out and slide left
- **Priority Queue Insert**: Scale and rotate in
- **Priority Queue Remove**: Scale and rotate out
- **Active Element**: Pulsing animation

## Empty States

Each structure type displays a specific empty state:

- **Stack**: 📚 "Stack is empty" - LIFO explanation
- **Queue**: 🚶 "Queue is empty" - FIFO explanation
- **Deque**: ↔️ "Deque is empty" - Double-ended explanation
- **Priority Queue**: 🎯 "Priority Queue is empty" - Heap structure explanation

## Styling

The component uses CSS variables from `index.css`:

```css
--accent-primary: #8b5cf6;    /* Purple */
--accent-secondary: #f472b6;   /* Pink */
--accent-tertiary: #38bdf8;    /* Blue */
--accent-success: #34d399;     /* Green */
--accent-warning: #fbbf24;     /* Yellow */
```

Custom animations are defined inline and in `index.css` under the Stack/Queue section.

## Example Integration

See `StackQueueCanvas.demo.jsx` for a complete working example with playback controls.

## Testing

Run tests with:
```bash
npm test -- src/components/StackQueueCanvas.test.jsx
```

The test suite includes:
- Empty state rendering for all structure types
- Element rendering for all structure types
- Step information display
- Unknown structure type handling

## Hover Effects

- **Element Hover**: Scale up and brighten
- **Priority Queue Hover**: Shows parent-child relationships in heap

## Implementation Notes

1. **Div-based Rendering**: Uses flexbox divs instead of SVG for smooth CSS transitions
2. **Animation Delays**: Staggered animations for visual appeal
3. **Color Coding**: Dynamic colors based on element state
4. **Responsive**: Horizontal structures scroll on small screens
5. **Accessibility**: Proper semantic HTML structure

## Browser Support

Works in all modern browsers that support:
- CSS Flexbox
- CSS Animations
- CSS Custom Properties (variables)
- CSS backdrop-filter

## Future Enhancements

Possible improvements:
- SVG-based heap tree visualization for priority queue
- Sound effects for operations
- Interactive drag-and-drop for custom values
- Export animation as GIF/video
- Compare multiple structures side-by-side
