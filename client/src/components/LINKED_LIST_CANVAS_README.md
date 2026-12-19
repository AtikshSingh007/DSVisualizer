# LinkedListCanvas Component

A React component for visualizing linked lists (singly, doubly, and circular) with step-by-step algorithm execution tracing.

## Features

- **SVG-based rendering** - Smooth, scalable graphics with animations
- **Multiple list types** - Supports singly, doubly, and circular linked lists
- **Color-coded states** - Visual feedback for different node states
- **Trace visualization** - Step-by-step playback of operations
- **Head/Tail markers** - Clear indication of list boundaries
- **Pointer arrows** - Next (blue) and prev (purple) pointer visualization
- **Empty state handling** - User-friendly message when no list exists
- **Responsive layout** - Auto-spacing and scaling

## Usage

```jsx
import LinkedListCanvas from './components/LinkedListCanvas';

function MyComponent() {
  const head = {
    id: 'node-0',
    value: 10,
    next: {
      id: 'node-1',
      value: 20,
      next: null
    }
  };

  const trace = [
    { type: 'visit', node: { id: 'node-0', value: 10 }, operation: 'searching' },
    { type: 'found', node: { id: 'node-0', value: 10 }, position: 0 }
  ];

  return (
    <LinkedListCanvas
      trace={trace}
      currentStep={0}
      head={head}
      listType="singly"
    />
  );
}
```

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `trace` | Array | No | `[]` | Array of operation steps for visualization |
| `currentStep` | Number | No | `0` | Current step index in the trace |
| `head` | Object | No | `null` | Head node of the linked list |
| `listType` | String | No | `'singly'` | Type of list: `'singly'`, `'doubly'`, or `'circular'` |

## Node Structure

### Singly Linked List Node
```javascript
{
  id: 'node-0',      // Unique identifier
  value: 10,         // Node value
  next: <Node>|null  // Reference to next node
}
```

### Doubly Linked List Node
```javascript
{
  id: 'node-0',
  value: 10,
  next: <Node>|null,
  prev: <Node>|null  // Reference to previous node
}
```

### Circular Linked List Node
```javascript
{
  id: 'node-0',
  value: 10,
  next: <Node>  // Last node points back to head
}
```

## Trace Format

The `trace` prop accepts an array of step objects. Each step can have different types:

### Visit Step
```javascript
{
  type: 'visit',
  node: { id: 'node-0', value: 10 },
  operation: 'searching' | 'finding_tail' | 'finding_position' | 'traversing' | 'reversing',
  step: 0
}
```

### Create Node Step
```javascript
{
  type: 'create_node',
  node: { id: 'node-0', value: 10 },
  step: 0
}
```

### Delete Node Step
```javascript
{
  type: 'delete_node',
  deletedNode: { id: 'node-0', value: 10 },
  step: 0
}
```

### Pointer Change Step
```javascript
{
  type: 'pointer_change',
  from: 'node-0',
  to: 'node-1',
  pointerType: 'next' | 'prev',
  circular: false,
  step: 0
}
```

### Found Step
```javascript
{
  type: 'found',
  node: { id: 'node-0', value: 10 },
  position: 0,
  step: 0
}
```

### Search Steps
```javascript
{
  type: 'search_start',
  value: 10,
  step: 0
}

{
  type: 'search_complete',
  value: 10,
  found: true,
  position: 0,
  step: 1
}
```

### Reverse Steps
```javascript
{
  type: 'reverse_start',
  step: 0
}

{
  type: 'reverse_complete',
  step: 1
}
```

## Node States

The component automatically determines node states based on the current trace step:

| State | Color | Description |
|-------|-------|-------------|
| `default` | Gray (#374151) | Normal, unvisited node |
| `inserting` | Green (#34d399) | Node being inserted |
| `deleting` | Pink (#f472b6) | Node being deleted |
| `current` | Yellow (#fbbf24) | Currently visited node |
| `searching` | Blue (#38bdf8) | Node being searched or found |

## Layout

- **Node dimensions**: 80px × 60px rectangles with rounded corners
- **Horizontal spacing**: 150px between nodes
- **Head marker**: Displayed above the first node
- **Tail marker**: Displayed above the last node (non-circular lists)
- **NULL indicator**: Shown at the end of non-circular lists
- **Position labels**: Shown below each node as `[index]`

## Pointer Visualization

### Next Pointer (Blue)
- Rendered as a horizontal arrow from right edge of node to left edge of next node
- Uses blue color (#3b82f6)

### Prev Pointer (Purple)
- Rendered as a horizontal arrow below the nodes (doubly linked lists)
- Uses purple color (#8b5cf6)
- Points from left to right (backward)

### Circular Connection (Green)
- Rendered as a curved arrow from the last node back to the head
- Uses green color (#10b981)
- Arcs above the nodes

## Animations

- **Node appearance**: Fade in with scale and translateY animation
- **Arrow appearance**: Fade in with staggered timing
- **State transitions**: Smooth color and border transitions
- **Hover effects**: Scale transform and glow filter

## Empty State

When `head` is `null`, the component displays:
- 🔗 Chain link emoji icon
- "No Linked List to Display" heading
- "Create a list by running the visualization above." message

## Styling

The component includes inline styles and CSS animations. It uses:
- **Inter** font for labels and text
- **JetBrains Mono** font for node IDs
- CSS animations for smooth transitions
- SVG filters for glow effects

## Examples

### Singly Linked List
```jsx
<LinkedListCanvas
  head={singlyListHead}
  listType="singly"
  trace={[]}
  currentStep={0}
/>
```

### Doubly Linked List with Trace
```jsx
<LinkedListCanvas
  head={doublyListHead}
  listType="doubly"
  trace={insertTrace}
  currentStep={5}
/>
```

### Circular Linked List
```jsx
<LinkedListCanvas
  head={circularListHead}
  listType="circular"
  trace={[]}
  currentStep={0}
/>
```

## Integration with LinkedListTracer

The component is designed to work seamlessly with the `linkedListTracer.js` engine:

```javascript
import { createLinkedListTracer } from '../engine/linkedListTracer';

const tracer = createLinkedListTracer();
const head = tracer.createList([1, 2, 3], 'singly');
const trace = tracer.getTrace();

<LinkedListCanvas
  head={head}
  listType="singly"
  trace={trace}
  currentStep={currentStep}
/>
```

## Accessibility

- Uses semantic SVG elements
- Provides clear visual feedback for all states
- Hover states for better interactivity
- Clear step descriptions in the info overlay

## Performance

- Memoized node collection and connections calculation
- Limited traversal to prevent infinite loops (max 50 nodes)
- Efficient SVG rendering with minimal re-renders
- Optimized animation timings

## Browser Support

Compatible with all modern browsers that support:
- SVG
- CSS animations
- ES6+ JavaScript
- React 18+

## Related Components

- **TreeCanvas** - Similar visualization component for tree structures
- **GraphCanvas** - Graph visualization component
- **SortingCanvas** - Array sorting visualization component
- **StackQueueCanvas** - Stack and queue visualization component
