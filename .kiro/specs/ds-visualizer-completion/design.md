# Design Document: DSVisualizer Feature Completion

## 1. Overview

Complete the DSVisualizer project by implementing the remaining four visualizers following the established architectural patterns from the Graph and DP visualizers.

**Current State:**
- ✅ Graph Visualizer (BFS, DFS, Dijkstra, etc.)
- ✅ DP Visualizer (10+ CSES problems)

**To Implement:**
- 🌳 Tree Visualizer
- 🔄 Sorting Visualizer
- 📚 Stack & Queue Visualizer
- 🔗 Linked List Visualizer

## 2. Architecture Patterns (Established)

### 2.1 Frontend Architecture

```
pages/
  ├── [Feature]Page.jsx         # Main page component
components/
  ├── [Feature]Canvas.jsx       # Visualization canvas
  ├── CodeEditor.jsx            # Reusable code editor
  ├── InputPanel.jsx            # Reusable input panel
  ├── StepControls.jsx          # Reusable playback controls
  ├── Sidebar.jsx               # Problem selector (or inline)
engine/
  ├── [feature]Tracer.js        # Execution tracer
  ├── [feature]Problems.js      # Pre-built problems/algorithms
```

### 2.2 Tracer Pattern

Each tracer follows this structure:
```javascript
export function create[Feature]Tracer() {
  const trace = [];
  
  return {
    execute(code, inputs) {
      // 1. Parse and validate code
      // 2. Set up instrumentation (Proxy, helper functions)
      // 3. Execute user code with tracing
      // 4. Return { success, trace, [metadata] } or { success: false, error }
    }
  };
}
```

### 2.3 Page Component Pattern

Each page follows this structure:
1. **State Management**: activeProblem, code, inputs, trace, playback state
2. **Problem Loading**: useEffect to load problem code/inputs on selection
3. **Visualization Execution**: tracer.execute() triggered by "Visualize" button
4. **Playback Loop**: useEffect-based step progression with speed control
5. **Layout**: Sidebar/Problem List → Editor/Input → Visualization Canvas

### 2.4 Styling Convention

- Uses CSS variables from `index.css` (midnight amethyst theme)
- Glass morphism effects (`backdrop-filter: blur()`)
- Consistent color coding:
  - `--accent-primary` (#8b5cf6): Primary actions, computed states
  - `--accent-secondary` (#f472b6): Active/computing states
  - `--accent-tertiary` (#38bdf8): Dependencies, connections
  - `--accent-success` (#34d399): Success states
  - `--accent-warning` (#fbbf24): Selected/highlighted states

## 3. Feature Designs

---

## 3.1 Tree Visualizer 🌳

### 3.1.1 Core Features

**Tree Types:**
- Binary Tree (basic structure)
- Binary Search Tree (BST)
- AVL Tree (self-balancing)
- Red-Black Tree (self-balancing)

**Operations:**
- Insert node
- Delete node
- Search node
- Traversals: Inorder, Preorder, Postorder, Level-order
- Rotations (for AVL/RB trees): Left, Right, Left-Right, Right-Left

**Visualization:**
- Hierarchical tree layout (D3-style or manual calculation)
- Animated node insertions/deletions with tree restructuring
- Highlight current node during traversal
- Show rotation animations for balancing
- Display node values and metadata (height, color for RB trees)

### 3.1.2 Technical Design

**Components:**
- `TreePage.jsx`: Main page with sidebar for tree type selection
- `TreeCanvas.jsx`: SVG-based tree rendering with animations
- `TreeNode.jsx`: Individual node component (optional, can be inline SVG)

**Tracer (`treeTracer.js`):**
```javascript
export function createTreeTracer() {
  const trace = [];
  
  // Tree node representation
  class TreeNode {
    constructor(value) {
      this.value = value;
      this.left = null;
      this.right = null;
      this.height = 1; // for AVL
      this.color = 'RED'; // for RB tree
    }
  }
  
  // Helper functions exposed to user code
  const helpers = {
    insertNode(root, value, type) {
      // Record insertion trace
      trace.push({ type: 'insert', value, timestamp: trace.length });
    },
    deleteNode(root, value, type) {
      // Record deletion trace
    },
    traverse(root, order) {
      // Record traversal sequence
    },
    rotate(node, direction) {
      // Record rotation
    }
  };
  
  return {
    execute(code, inputs) {
      // Execute user tree operations
      // Return { success: true, trace, root }
    }
  };
}
```

**Problems (`treeProblems.js`):**
```javascript
export default [
  {
    id: 'bst-insert',
    title: 'BST Insert',
    type: 'bst',
    operations: ['insert'],
    code: `function solve(inputs, insertNode) { ... }`,
    inputFields: [
      { name: 'values', label: 'Values to Insert', type: 'text', defaultValue: '5,3,7,1,4,6,9' }
    ]
  },
  {
    id: 'avl-insert',
    title: 'AVL Tree Insert with Balancing',
    type: 'avl',
    operations: ['insert', 'rotate'],
    // ...
  },
  // ... more problems
];
```

**Layout Algorithm:**
- Use Reingold-Tilford algorithm for optimal tree layout
- Or simplified approach: 
  - Level-based Y positioning: `y = level * levelHeight`
  - Recursive horizontal spacing based on subtree width

**Canvas Rendering:**
- SVG-based for crisp lines and text
- Nodes: circles with values
- Edges: lines from parent to children
- Animations: CSS transitions for position changes, opacity for insert/delete

---

## 3.2 Sorting Visualizer 🔄

### 3.2.1 Core Features

**Algorithms:**
- Bubble Sort
- Selection Sort
- Insertion Sort
- Merge Sort
- Quick Sort
- Heap Sort
- Counting Sort
- Radix Sort

**Operations Tracked:**
- Array reads (comparisons)
- Array writes (swaps/moves)
- Subarrays being processed (merge sort, quick sort)
- Auxiliary arrays (merge sort, counting sort)

**Visualization:**
- Bar chart representation of array values
- Color-coded bars:
  - Default: unprocessed
  - Comparing: two bars being compared
  - Swapping: bars being swapped
  - Sorted: final position
  - Pivot: pivot element (quick sort)
  - Auxiliary: elements in temp array

### 3.2.2 Technical Design

**Components:**
- `SortingPage.jsx`: Main page with algorithm selector
- `SortingCanvas.jsx`: Bar chart visualization
- No sidebar needed (inline algorithm selector like graph page)

**Tracer (`sortingTracer.js`):**
```javascript
export function createSortingTracer() {
  const trace = [];
  
  // Traced array with operation tracking
  function createTracedArray(arr) {
    return new Proxy([...arr], {
      get(target, prop) {
        const idx = Number(prop);
        if (!isNaN(idx)) {
          trace.push({ type: 'read', index: idx, value: target[idx] });
        }
        return target[prop];
      },
      set(target, prop, value) {
        const idx = Number(prop);
        if (!isNaN(idx)) {
          trace.push({ type: 'write', index: idx, value });
        }
        target[prop] = value;
        return true;
      }
    });
  }
  
  // Helper to mark comparison
  const helpers = {
    compare(i, j) {
      trace.push({ type: 'compare', indices: [i, j] });
    },
    swap(arr, i, j) {
      trace.push({ type: 'swap', indices: [i, j] });
      [arr[i], arr[j]] = [arr[j], arr[i]];
    },
    markSorted(i) {
      trace.push({ type: 'sorted', index: i });
    },
    setPivot(i) {
      trace.push({ type: 'pivot', index: i });
    }
  };
  
  return {
    execute(code, inputs) {
      // Execute sorting algorithm
      // Return { success: true, trace, array }
    }
  };
}
```

**Problems (`sortingProblems.js`):**
```javascript
export default [
  {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    description: 'Repeatedly swap adjacent elements if they are in wrong order.',
    code: `function solve(arr, compare, swap, markSorted) { ... }`,
    inputFields: [
      { name: 'array', label: 'Array', type: 'text', defaultValue: '64,34,25,12,22,11,90' }
    ],
    complexity: { time: 'O(n²)', space: 'O(1)' }
  },
  // ... more algorithms
];
```

**Canvas Rendering:**
- Bars: `<div>` elements with heights proportional to values
- Use CSS transitions for smooth bar movements
- Color classes applied based on current trace step
- Display stats: comparisons, swaps, time complexity

---

## 3.3 Stack & Queue Visualizer 📚

### 3.3.1 Core Features

**Data Structures:**
- Stack (LIFO)
- Queue (FIFO)
- Deque (Double-ended queue)
- Priority Queue (Min-heap / Max-heap)

**Operations:**
- Stack: push, pop, peek, isEmpty
- Queue: enqueue, dequeue, peek, isEmpty
- Deque: pushFront, pushBack, popFront, popBack
- Priority Queue: insert, extractMin/Max, peek

**Visualization:**
- Stack: Vertical stack of boxes (top = last element)
- Queue: Horizontal row (front → rear)
- Deque: Horizontal row with arrows on both ends
- Priority Queue: Heap tree structure OR array representation with highlighting

### 3.3.2 Technical Design

**Components:**
- `StackQueuePage.jsx`: Main page with structure type selector
- `StackQueueCanvas.jsx`: Renders selected data structure
- `StackCanvas.jsx`, `QueueCanvas.jsx`, `DequeCanvas.jsx`, `PriorityQueueCanvas.jsx` (optional sub-components)

**Tracer (`stackQueueTracer.js`):**
```javascript
export function createStackQueueTracer() {
  const trace = [];
  
  // Traced data structure implementations
  class TracedStack {
    constructor() {
      this.items = [];
    }
    push(item) {
      trace.push({ type: 'push', value: item, state: [...this.items] });
      this.items.push(item);
    }
    pop() {
      const value = this.items.pop();
      trace.push({ type: 'pop', value, state: [...this.items] });
      return value;
    }
    // ... other methods
  }
  
  // Similar for TracedQueue, TracedDeque, TracedPriorityQueue
  
  return {
    execute(code, inputs) {
      // Provide traced data structure to user code
      // Return { success: true, trace, structureType }
    }
  };
}
```

**Problems (`stackQueueProblems.js`):**
```javascript
export default [
  {
    id: 'stack-operations',
    title: 'Stack Operations',
    type: 'stack',
    description: 'Push and pop elements from a stack.',
    code: `function solve(stack, inputs) { ... }`,
    inputFields: [
      { name: 'operations', label: 'Operations', type: 'text', defaultValue: 'push:5,push:3,pop,push:7,pop,pop' }
    ]
  },
  {
    id: 'balanced-parentheses',
    title: 'Balanced Parentheses',
    type: 'stack',
    description: 'Check if parentheses in a string are balanced using a stack.',
    // ...
  },
  {
    id: 'queue-operations',
    title: 'Queue Operations',
    type: 'queue',
    // ...
  },
  {
    id: 'priority-queue-operations',
    title: 'Priority Queue (Min-Heap)',
    type: 'priority-queue',
    // ...
  }
];
```

**Canvas Rendering:**
- Stack: Vertical flexbox with items stacked from bottom to top
- Queue: Horizontal flexbox with arrow indicators (front/rear)
- Animation: Slide-in for push/enqueue, fade-out for pop/dequeue
- For priority queue: Either tree view (like tree visualizer) or array view with parent-child relationships highlighted

---

## 3.4 Linked List Visualizer 🔗

### 3.4.1 Core Features

**List Types:**
- Singly Linked List
- Doubly Linked List
- Circular Linked List

**Operations:**
- Insert: at head, at tail, at position
- Delete: from head, from tail, by value
- Search: find node by value
- Reverse: reverse the list
- Traverse: iterate through list

**Visualization:**
- Nodes: boxes with value and pointer(s)
- Pointers: arrows connecting nodes
- Animate pointer changes during insert/delete
- Highlight current node during traversal
- Show head/tail pointers

### 3.4.2 Technical Design

**Components:**
- `LinkedListPage.jsx`: Main page with list type selector
- `LinkedListCanvas.jsx`: Horizontal node chain rendering

**Tracer (`linkedListTracer.js`):**
```javascript
export function createLinkedListTracer() {
  const trace = [];
  
  // Node classes
  class ListNode {
    constructor(value) {
      this.value = value;
      this.next = null;
      this.id = `node-${Date.now()}-${Math.random()}`;
    }
  }
  
  class DoublyListNode extends ListNode {
    constructor(value) {
      super(value);
      this.prev = null;
    }
  }
  
  // Traced list operations
  const helpers = {
    insertHead(head, value) {
      const newNode = new ListNode(value);
      trace.push({ type: 'insert-head', node: newNode, timestamp: trace.length });
      newNode.next = head;
      return newNode;
    },
    deleteHead(head) {
      if (!head) return null;
      trace.push({ type: 'delete-head', node: head, timestamp: trace.length });
      return head.next;
    },
    traverse(head) {
      let curr = head;
      while (curr) {
        trace.push({ type: 'visit', node: curr });
        curr = curr.next;
      }
    },
    // ... more operations
  };
  
  return {
    execute(code, inputs) {
      // Execute list operations
      // Return { success: true, trace, listType }
    }
  };
}
```

**Problems (`linkedListProblems.js`):**
```javascript
export default [
  {
    id: 'singly-insert-delete',
    title: 'Singly Linked List Insert & Delete',
    type: 'singly',
    operations: ['insertHead', 'insertTail', 'deleteHead'],
    code: `function solve(inputs, insertHead, insertTail, deleteHead) { ... }`,
    inputFields: [
      { name: 'operations', label: 'Operations', type: 'text', defaultValue: 'insertHead:5,insertTail:10,insertHead:3,deleteHead' }
    ]
  },
  {
    id: 'reverse-list',
    title: 'Reverse Linked List',
    type: 'singly',
    description: 'Reverse a singly linked list by updating pointers.',
    // ...
  },
  {
    id: 'detect-cycle',
    title: 'Detect Cycle (Floyd\'s Algorithm)',
    type: 'singly',
    // ...
  }
];
```

**Canvas Rendering:**
- SVG-based for arrows
- Nodes: rectangles with value and pointer arrow
- Arrows: SVG paths from one node to next
- Animation: Smooth transitions for pointer changes
- Use horizontal layout with auto-spacing

---

## 4. Database Schema (Backend)

No new backend models needed. The existing `Problem` model can store all visualizer types:

```javascript
{
  title: String,
  slug: String,
  category: String,  // 'tree', 'sorting', 'stack-queue', 'linked-list'
  difficulty: String,
  code: String,
  inputFields: Array,
  metadata: Object  // For storing extra info like tree type, sort complexity
}
```

**Migration:** Seed database with new problems for each visualizer type using `server/seed.js` pattern.

---

## 5. Routing & Navigation

Update `App.jsx`:
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/dp" element={<DPPage />} />
  <Route path="/graph" element={<GraphPage />} />
  <Route path="/tree" element={<TreePage />} />
  <Route path="/sorting" element={<SortingPage />} />
  <Route path="/stack-queue" element={<StackQueuePage />} />
  <Route path="/linked-list" element={<LinkedListPage />} />
</Routes>
```

Update `Home.jsx` to enable all visualizer cards (remove `coming-soon` status).

Update `Navbar.jsx` to include links to all visualizers.

---

## 6. Implementation Order & Commit Structure

### Phase 1: Tree Visualizer
- Commit 1: Create TreePage component structure and routing
- Commit 2: Implement treeTracer.js with basic BST operations
- Commit 3: Implement TreeCanvas component with SVG rendering
- Commit 4: Add treeProblems.js with 5-7 pre-built problems
- Commit 5: Add animations and polish (rotations, colors, legends)

### Phase 2: Sorting Visualizer
- Commit 1: Create SortingPage component structure and routing
- Commit 2: Implement sortingTracer.js with array instrumentation
- Commit 3: Implement SortingCanvas component with bar chart
- Commit 4: Add sortingProblems.js with 6-8 algorithms
- Commit 5: Add animations, stats display, and complexity info

### Phase 3: Stack & Queue Visualizer
- Commit 1: Create StackQueuePage component structure and routing
- Commit 2: Implement stackQueueTracer.js with traced data structures
- Commit 3: Implement StackQueueCanvas with multi-structure rendering
- Commit 4: Add stackQueueProblems.js with 6-8 problems
- Commit 5: Add animations and operation highlighting

### Phase 4: Linked List Visualizer
- Commit 1: Create LinkedListPage component structure and routing
- Commit 2: Implement linkedListTracer.js with node tracking
- Commit 3: Implement LinkedListCanvas with SVG node/pointer rendering
- Commit 4: Add linkedListProblems.js with 5-7 problems
- Commit 5: Add pointer animations and traversal highlighting

### Phase 5: Integration & Polish
- Commit 1: Update Home.jsx to enable all visualizers
- Commit 2: Update Navbar.jsx with all navigation links
- Commit 3: Seed database with new problems (backend)
- Commit 4: Update README.md with complete feature list
- Commit 5: Final testing and bug fixes

---

## 7. Code Reuse Strategy

**Reusable Components:**
- `CodeEditor.jsx` ✅ (already implemented, no changes)
- `InputPanel.jsx` ✅ (already implemented, no changes)
- `StepControls.jsx` ✅ (already implemented, no changes)
- `Navbar.jsx` ✅ (minor update: add new nav links)

**New Components Per Visualizer:**
- `[Feature]Page.jsx` (follows DPPage/GraphPage pattern)
- `[Feature]Canvas.jsx` (custom visualization logic)
- `engine/[feature]Tracer.js` (follows dpTracer/graphTracer pattern)
- `engine/[feature]Problems.js` (follows csesProblems/graphProblems pattern)

**Styling:**
- Reuse existing CSS classes from `index.css`
- Add feature-specific classes as needed (`.tree-node`, `.sorting-bar`, etc.)

---

## 8. Testing Strategy

**Manual Testing Per Feature:**
1. Load pre-built problem → verify code/inputs load
2. Click "Visualize" → verify trace generation
3. Test playback controls: play, pause, step forward/back, reset, speed adjust
4. Test custom code mode → verify error handling
5. Test edge cases: empty input, single element, large input

**Browser Compatibility:**
- Chrome/Edge (primary)
- Firefox
- Safari (test backdrop-filter support)

**Responsive Design:**
- Desktop: 1920x1080, 1366x768
- Tablet: 768x1024
- Mobile: Not primary focus (can be future enhancement)

---

## 9. Error Handling

Follow existing pattern:
- Catch code execution errors in tracer
- Display error banner in page component
- Validate inputs before execution
- Handle edge cases gracefully (empty arrays, null nodes, etc.)

---

## 10. Performance Considerations

**Large Inputs:**
- Limit array size for sorting visualizer (e.g., max 100 elements)
- Limit tree depth (e.g., max 50 nodes)
- Limit linked list length (e.g., max 50 nodes)
- Optimize trace storage (don't store redundant data)

**Animations:**
- Use CSS transitions over JavaScript animations where possible
- RequestAnimationFrame for smooth playback
- Debounce speed slider changes

---

## 11. Documentation

Update documentation files:
- **README.md**: Add sections for all 4 new visualizers
- **Individual guides** (optional): Create TREE_VISUALIZER_GUIDE.md, SORTING_VISUALIZER_GUIDE.md, etc.
- **API docs**: Document any new backend endpoints (if added)

---

## 12. Deployment

No changes needed to deployment configuration:
- Netlify config (frontend) ✅
- Render config (backend) ✅
- Both already configured for MERN stack

After implementation:
1. Build client: `cd client && npm run build`
2. Test production build locally
3. Push to GitHub
4. Verify Netlify/Render auto-deploy

---

## 13. Success Criteria

✅ All 4 visualizers implemented and functional
✅ Consistent UI/UX across all visualizers
✅ Each visualizer has 5-8 pre-built problems
✅ Custom code mode works for all visualizers
✅ Smooth animations and playback controls
✅ Error handling and edge case coverage
✅ Documentation updated
✅ Code committed with clear, descriptive messages
✅ Successfully pushed to remote repository
✅ Project matches the quality and style of existing Graph/DP visualizers

---

## Appendix A: File Structure After Completion

```
DSVisualizer/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── DPPage.jsx ✅
│   │   │   ├── GraphPage.jsx ✅
│   │   │   ├── TreePage.jsx 🆕
│   │   │   ├── SortingPage.jsx 🆕
│   │   │   ├── StackQueuePage.jsx 🆕
│   │   │   └── LinkedListPage.jsx 🆕
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CodeEditor.jsx ✅
│   │   │   ├── InputPanel.jsx ✅
│   │   │   ├── StepControls.jsx ✅
│   │   │   ├── Sidebar.jsx ✅
│   │   │   ├── DPGrid1D.jsx ✅
│   │   │   ├── DPGrid2D.jsx ✅
│   │   │   ├── GraphCanvas.jsx ✅
│   │   │   ├── TreeCanvas.jsx 🆕
│   │   │   ├── SortingCanvas.jsx 🆕
│   │   │   ├── StackQueueCanvas.jsx 🆕
│   │   │   └── LinkedListCanvas.jsx 🆕
│   │   ├── engine/
│   │   │   ├── dpTracer.js ✅
│   │   │   ├── csesProblems.js ✅
│   │   │   ├── graphTracer.js ✅
│   │   │   ├── graphProblems.js ✅
│   │   │   ├── treeTracer.js 🆕
│   │   │   ├── treeProblems.js 🆕
│   │   │   ├── sortingTracer.js 🆕
│   │   │   ├── sortingProblems.js 🆕
│   │   │   ├── stackQueueTracer.js 🆕
│   │   │   ├── stackQueueProblems.js 🆕
│   │   │   ├── linkedListTracer.js 🆕
│   │   │   └── linkedListProblems.js 🆕
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
├── server/
│   ├── models/
│   │   └── Problem.js ✅
│   ├── routes/
│   │   └── problems.js ✅
│   ├── data/
│   │   └── [seed data files] 🆕
│   ├── seed.js
│   └── server.js
├── README.md
├── package.json
└── [config files]
```
