# LinkedListCanvas Visual Test Cases

This document describes visual test cases to manually verify the LinkedListCanvas component.

## Test Setup

1. Run the demo file: `LinkedListCanvas.demo.jsx`
2. Open browser developer tools to inspect SVG elements
3. Test each scenario below

## Test Cases

### TC-1: Empty State
**Setup**: Pass `head={null}`

**Expected**:
- Display empty state with 🔗 icon
- Show "No Linked List to Display" message
- Show help text
- No SVG nodes or arrows

**Verification**:
```jsx
<LinkedListCanvas head={null} trace={[]} currentStep={0} listType="singly" />
```

---

### TC-2: Singly Linked List - Basic Rendering
**Setup**: Create a simple 3-node list

**Expected**:
- 3 rectangular nodes displayed horizontally
- Each node shows its value prominently
- Node IDs displayed below values in smaller text
- Position indices [0], [1], [2] below each node
- Blue arrows connecting nodes left to right
- HEAD marker above first node
- TAIL marker above last node
- NULL text after the last node
- Proper spacing (150px between nodes)

**Node Structure**:
```javascript
{
  id: 'node-0',
  value: 10,
  next: {
    id: 'node-1',
    value: 20,
    next: {
      id: 'node-2',
      value: 30,
      next: null
    }
  }
}
```

---

### TC-3: Doubly Linked List - Prev Pointers
**Setup**: Create a 3-node doubly linked list

**Expected**:
- All features from TC-2
- Purple arrows below the nodes pointing backward (prev pointers)
- Purple arrows should point from right to left
- Both next (blue) and prev (purple) arrows visible

**Visual Check**:
- Blue arrows above nodes (next pointers)
- Purple arrows below nodes (prev pointers)
- Arrows should not overlap

---

### TC-4: Circular Linked List - Circular Arrow
**Setup**: Create a 3-node circular list

**Expected**:
- 3 nodes displayed horizontally
- Blue arrows connecting nodes
- Green curved arrow from last node back to first node
- Arc should curve above the nodes
- No TAIL marker (circular has no tail)
- No NULL indicator
- HEAD marker still present

**Visual Check**:
- Curved arrow should be clearly visible
- Arrow should use green color (#10b981)
- Arc should not overlap with nodes

---

### TC-5: Node State - Inserting
**Setup**: 
```javascript
trace = [
  { type: 'create_node', node: { id: 'node-1', value: 20 }, step: 0 }
];
currentStep = 0;
```

**Expected**:
- Node 'node-1' should be highlighted in green (#34d399)
- Thicker border (3px) on the highlighted node
- Glow effect around the node
- Step info shows "Creating node with value 20"

---

### TC-6: Node State - Deleting
**Setup**:
```javascript
trace = [
  { type: 'delete_node', deletedNode: { id: 'node-1', value: 20 }, step: 0 }
];
currentStep = 0;
```

**Expected**:
- Node 'node-1' should be highlighted in pink (#f472b6)
- Thicker border on the node
- Glow effect
- Step info shows "Deleting node with value 20"

---

### TC-7: Node State - Current/Visiting
**Setup**:
```javascript
trace = [
  { type: 'visit', node: { id: 'node-1', value: 20 }, operation: 'traversing', step: 0 }
];
currentStep = 0;
```

**Expected**:
- Node 'node-1' should be highlighted in yellow (#fbbf24)
- Thicker border
- Glow effect
- Step info shows "Traversing node 20"

---

### TC-8: Node State - Searching
**Setup**:
```javascript
trace = [
  { type: 'visit', node: { id: 'node-1', value: 20 }, operation: 'searching', step: 0 }
];
currentStep = 0;
```

**Expected**:
- Node 'node-1' should be highlighted in blue (#38bdf8)
- Step info shows "Searching node 20"

---

### TC-9: Search Operation - Found
**Setup**:
```javascript
trace = [
  { type: 'found', node: { id: 'node-1', value: 20 }, position: 1, step: 0 }
];
currentStep = 0;
```

**Expected**:
- Node 'node-1' highlighted in blue
- Step info shows "Found value 20 at position 1"

---

### TC-10: Hover Interaction
**Setup**: Render any list

**Actions**: 
1. Move mouse over a node
2. Move mouse away from node

**Expected**:
- On hover: Node scales up slightly (1.05x)
- On hover: Glow effect appears
- On leave: Node returns to normal size
- Smooth transition animation

---

### TC-11: Step Navigation - Multiple Steps
**Setup**:
```javascript
trace = [
  { type: 'create_node', node: { id: 'node-0', value: 10 }, step: 0 },
  { type: 'visit', node: { id: 'node-0', value: 10 }, operation: 'searching', step: 1 },
  { type: 'found', node: { id: 'node-0', value: 10 }, position: 0, step: 2 }
];
```

**Actions**: Navigate through currentStep 0, 1, 2

**Expected**:
- Step 0: Node green (inserting)
- Step 1: Node blue (searching)
- Step 2: Node blue (found)
- Step counter updates: "Step 1 / 3", "Step 2 / 3", "Step 3 / 3"
- Description changes accordingly

---

### TC-12: Long List - Layout
**Setup**: Create a 10-node list

**Expected**:
- All nodes visible
- Proper horizontal spacing maintained
- SVG width expands to accommodate all nodes
- Scrollable if needed
- No overlapping nodes or arrows
- Position indices [0] through [9] visible

---

### TC-13: Animation - Node Appearance
**Setup**: Render a list from scratch

**Expected**:
- Nodes appear with fade-in animation
- Nodes scale from 0.5 to 1.0
- Nodes translate from Y-20 to Y-0
- Staggered timing (each node after previous)
- Duration: 0.4s per node

**Visual Check**:
- Watch nodes appear one by one
- Smooth animation without jank
- No flickering

---

### TC-14: Animation - Arrow Appearance
**Setup**: Render a list from scratch

**Expected**:
- Arrows fade in after nodes
- Staggered timing for each arrow
- Duration: 0.4s per arrow
- Smooth opacity transition

---

### TC-15: Pointer Change Operation
**Setup**:
```javascript
trace = [
  { 
    type: 'pointer_change', 
    from: 'node-0', 
    to: 'node-1', 
    pointerType: 'next',
    step: 0 
  }
];
```

**Expected**:
- Step info shows "Updating next pointer"
- Arrow between node-0 and node-1 visible

---

### TC-16: Reverse Operation Steps
**Setup**:
```javascript
trace = [
  { type: 'reverse_start', step: 0 },
  { type: 'visit', node: { id: 'node-0', value: 10 }, operation: 'reversing', step: 1 },
  { type: 'reverse_complete', step: 2 }
];
```

**Expected**:
- Step 0: "Reversing list"
- Step 1: Node highlighted, "Reversing node 10" (or similar)
- Step 2: "List reversed"

---

### TC-17: Multiple List Types - Switch
**Setup**: Demo component with type selector

**Actions**:
1. View singly linked list
2. Switch to doubly linked list
3. Switch to circular linked list

**Expected**:
- List re-renders immediately
- Appropriate pointers shown for each type
- HEAD/TAIL markers update correctly
- NULL indicator appears/disappears as appropriate

---

### TC-18: Responsive Layout
**Setup**: Render list in different viewport sizes

**Expected**:
- SVG scales proportionally
- Maintains aspect ratio
- viewBox ensures entire list is visible
- Minimum height of 400px maintained
- No clipping of nodes or arrows

---

### TC-19: Edge Case - Single Node
**Setup**: Create a 1-node list

**Expected**:
- Single node displayed
- HEAD marker above node
- TAIL marker above node (same position)
- NULL indicator to the right
- Position [0] below node
- No arrows

---

### TC-20: Edge Case - Two Node Circular
**Setup**: Create 2-node circular list

**Expected**:
- 2 nodes displayed
- Blue arrow from node 0 to node 1
- Green curved arrow from node 1 back to node 0
- HEAD marker only
- No NULL indicator

---

## Color Reference

For manual verification of colors:

| State/Element | Color | Hex Code |
|---------------|-------|----------|
| Default node | Dark Gray | #374151 |
| Default border | Gray | #6b7280 |
| Inserting | Green | #34d399 |
| Deleting | Pink | #f472b6 |
| Current | Yellow | #fbbf24 |
| Searching | Blue | #38bdf8 |
| Next arrow | Blue | #3b82f6 |
| Prev arrow | Purple | #8b5cf6 |
| Circular arrow | Green | #10b981 |
| HEAD/TAIL text | Purple | #8b5cf6 |
| NULL text | Gray | #9ca3af |

## Fonts

- **Node values**: Inter, bold, 18px
- **Node IDs**: JetBrains Mono, 10px, 60% opacity
- **Position labels**: Inter, 12px, semi-bold
- **HEAD/TAIL**: Inter, 14px, bold
- **NULL**: JetBrains Mono, 16px, bold

## Success Criteria

All test cases should pass with:
- ✅ Correct visual appearance
- ✅ Smooth animations
- ✅ No console errors
- ✅ Proper state updates
- ✅ Responsive behavior
- ✅ Accessible hover states

## Browser Testing

Test in:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## Performance Checks

- Lists with 10+ nodes should render smoothly
- Hover effects should be instant
- Step navigation should be responsive
- No memory leaks on repeated renders
