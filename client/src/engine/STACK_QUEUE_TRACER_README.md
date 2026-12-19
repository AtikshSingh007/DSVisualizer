# Stack/Queue Tracer Engine

The `stackQueueTracer.js` module provides traced implementations of Stack, Queue, Deque, and Priority Queue data structures for visualization purposes.

## Overview

This tracer records every operation performed on the data structures, including:
- Structure initialization
- Element insertions/additions
- Element removals/extractions
- Peek operations
- State snapshots at each step
- Heap operations (for priority queues)

## Usage

### Basic Setup

```javascript
import { createStackQueueTracer } from './stackQueueTracer.js';

const tracer = createStackQueueTracer();

// User code that uses the structure
const code = `
function solve(structure, inputs) {
  structure.push(5);
  structure.push(10);
  return structure.pop();
}
`;

// Execute with structure type
const result = tracer.execute(code, { structureType: 'stack' });
```

### Return Format

```javascript
{
  success: true,
  trace: [
    { type: 'init', structureType: 'stack', state: [], step: 0, timestamp: ... },
    { type: 'push', value: 5, state: [], step: 1, timestamp: ... },
    { type: 'push_complete', value: 5, state: [5], step: 2, timestamp: ... },
    // ... more trace entries
  ],
  structure: [5, 10], // Current state as array
  structureType: 'stack',
  result: 10 // User function return value
}
```

## Data Structures

### 1. TracedStack (LIFO)

**Operations:**
- `push(value)` - Add element to top
- `pop()` - Remove and return top element
- `peek()` - View top element without removing
- `isEmpty()` - Check if stack is empty
- `size()` - Get number of elements
- `clear()` - Remove all elements
- `toArray()` - Get snapshot as array

**Example:**
```javascript
const result = tracer.execute(`
  function solve(structure, inputs) {
    structure.push(1);
    structure.push(2);
    structure.push(3);
    const top = structure.pop(); // Returns 3
    const peek = structure.peek(); // Returns 2
    return { top, peek, final: structure.toArray() };
  }
`, { structureType: 'stack' });
```

**Trace Types:**
- `init` - Stack initialized
- `push` - About to push value
- `push_complete` - Push completed
- `pop` - About to pop (shows value being removed)
- `pop_complete` - Pop completed
- `peek` - Peek operation
- `clear` / `clear_complete` - Clear operations

### 2. TracedQueue (FIFO)

**Operations:**
- `enqueue(value)` - Add element to rear
- `dequeue()` - Remove and return front element
- `peek()` - View front element without removing
- `isEmpty()` - Check if queue is empty
- `size()` - Get number of elements
- `clear()` - Remove all elements
- `toArray()` - Get snapshot as array

**Example:**
```javascript
const result = tracer.execute(`
  function solve(structure, inputs) {
    structure.enqueue(1);
    structure.enqueue(2);
    structure.enqueue(3);
    const front = structure.dequeue(); // Returns 1
    const peek = structure.peek(); // Returns 2
    return { front, peek, final: structure.toArray() };
  }
`, { structureType: 'queue' });
```

**Trace Types:**
- `init` - Queue initialized
- `enqueue` - About to enqueue value
- `enqueue_complete` - Enqueue completed
- `dequeue` - About to dequeue
- `dequeue_complete` - Dequeue completed
- `peek` - Peek operation
- `clear` / `clear_complete` - Clear operations

### 3. TracedDeque (Double-Ended Queue)

**Operations:**
- `pushFront(value)` - Add element to front
- `pushBack(value)` - Add element to back
- `popFront()` - Remove and return front element
- `popBack()` - Remove and return back element
- `peekFront()` - View front element
- `peekBack()` - View back element
- `isEmpty()` - Check if deque is empty
- `size()` - Get number of elements
- `clear()` - Remove all elements
- `toArray()` - Get snapshot as array

**Example:**
```javascript
const result = tracer.execute(`
  function solve(structure, inputs) {
    structure.pushBack(2);
    structure.pushFront(1);
    structure.pushBack(3);
    const front = structure.popFront(); // Returns 1
    const back = structure.popBack(); // Returns 3
    return { front, back, final: structure.toArray() };
  }
`, { structureType: 'deque' });
```

**Trace Types:**
- `init` - Deque initialized
- `pushFront` / `pushFront_complete` - Push to front
- `pushBack` / `pushBack_complete` - Push to back
- `popFront` / `popFront_complete` - Pop from front
- `popBack` / `popBack_complete` - Pop from back
- `peekFront` / `peekBack` - Peek operations
- `clear` / `clear_complete` - Clear operations

### 4. TracedPriorityQueue (Min-Heap / Max-Heap)

**Operations:**
- `insert(value)` - Insert element (triggers heapify-up)
- `extract()` - Remove and return root (min/max)
- `peek()` - View root without removing
- `isEmpty()` - Check if heap is empty
- `size()` - Get number of elements
- `clear()` - Remove all elements
- `toArray()` - Get heap array snapshot

**Configuration:**
```javascript
// Min-heap (default)
{ structureType: 'priorityQueue', mode: 'min' }

// Max-heap
{ structureType: 'priorityQueue', mode: 'max' }

// Custom comparator (advanced)
{ 
  structureType: 'priorityQueue',
  compareFn: (a, b) => a.priority < b.priority // Custom comparison
}
```

**Example:**
```javascript
const result = tracer.execute(`
  function solve(structure, inputs) {
    structure.insert(15);
    structure.insert(5);
    structure.insert(20);
    structure.insert(3);
    
    const min1 = structure.extract(); // Returns 3
    const min2 = structure.extract(); // Returns 5
    
    return { min1, min2, remaining: structure.toArray() };
  }
`, { structureType: 'priorityQueue', mode: 'min' });
```

**Trace Types:**
- `init` - Priority queue initialized
- `insert` / `insert_complete` - Insert operations
- `extract` / `extract_complete` - Extract operations
- `heapifyUp_start` / `heapifyUp_complete` - Bubble up process
- `heapifyDown_start` / `heapifyDown_complete` - Bubble down process
- `swap` - Heap element swap (includes indices and values)
- `peek` - Peek operation
- `clear` / `clear_complete` - Clear operations

**Heap Array Structure:**
Priority queue traces include `heapArray` field showing the internal array representation where:
- Index 0 is the root (min/max element)
- For index `i`:
  - Left child: `2*i + 1`
  - Right child: `2*i + 2`
  - Parent: `floor((i-1)/2)`

## Error Handling

All structures handle underflow gracefully:

```javascript
// Stack/Queue/Deque underflow returns undefined
const stack = new TracedStack();
const value = stack.pop(); // Returns undefined, traces error

// Priority Queue underflow returns undefined
const pq = new TracedPriorityQueue();
const value = pq.extract(); // Returns undefined, traces error
```

**Error Trace Entry:**
```javascript
{
  type: 'pop',
  value: undefined,
  error: 'Stack underflow',
  state: [],
  step: X,
  timestamp: ...
}
```

## Trace Format

Each trace entry contains:
- `type` - Operation type (e.g., 'push', 'pop', 'insert', 'extract')
- `value` - Element involved (if applicable)
- `state` or `heapArray` - Structure snapshot after operation
- `step` - Sequential step number
- `timestamp` - Operation timestamp
- Additional fields depending on operation (e.g., `index1`, `index2` for swaps)

## Integration with Visualization

The tracer is designed to work with visualization components:

1. **Initial State:** `init` trace entry shows empty structure
2. **Operation Pairs:** Most operations have start/complete pairs for animation
3. **State Snapshots:** Every trace entry includes current structure state
4. **Heap Details:** Priority queue includes detailed heap operations for educational visualization

## Advanced Usage

### Creating Multiple Structures

```javascript
function solve(structure, inputs, TracedStack, TracedQueue) {
  const stack = new TracedStack();
  const queue = new TracedQueue();
  
  stack.push(1);
  queue.enqueue(2);
  
  return { stackTop: stack.pop(), queueFront: queue.dequeue() };
}
```

### Custom Priority Queue Comparator

```javascript
// For objects with priorities
const result = tracer.execute(`
  function solve(structure, inputs) {
    structure.insert({ task: 'A', priority: 5 });
    structure.insert({ task: 'B', priority: 2 });
    structure.insert({ task: 'C', priority: 8 });
    
    return structure.extract(); // Returns { task: 'B', priority: 2 }
  }
`, {
  structureType: 'priorityQueue',
  compareFn: (a, b) => a.priority < b.priority
});
```

## Testing

Run the manual tests:
```bash
node client/src/engine/stackQueueTracer.manual-test.js
node client/src/engine/stackQueueTracer.error-test.js
```

## Implementation Notes

- **Stack:** Uses array with push/pop (O(1) operations)
- **Queue:** Uses array with shift (O(n) dequeue, suitable for visualization)
- **Deque:** Uses array with shift/unshift/push/pop
- **Priority Queue:** Binary heap implementation with array storage
  - Min-heap: Parent < Children
  - Max-heap: Parent > Children
  - Insert: O(log n) with heapify-up
  - Extract: O(log n) with heapify-down

## Future Enhancements

Potential additions:
- Circular queue optimization
- Linked list based implementations
- D-ary heap support (not just binary)
- Fibonacci heap for advanced use cases
