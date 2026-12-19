# Stack & Queue Page - Manual Test Guide

## Test Date
Created: December 19, 2026

## Component Implementation Status
✅ StackQueuePage component created
✅ Routing added to App.jsx for `/stack-queue`
✅ Navbar updated with "Stack & Queue" link
✅ Sidebar with tabs (Data Structures, Problems) implemented
✅ CSS styles for sidebar tabs added

## Manual Testing Checklist

### 1. Navigation Test
- [ ] Open http://localhost:5173/DSVisualizer/
- [ ] Click "Stack & Queue" link in navbar
- [ ] Verify URL changes to `/stack-queue`
- [ ] Verify "Stack & Queue" link is highlighted in navbar

### 2. Page Structure Test
- [ ] Verify sidebar displays "Stack & Queue" header
- [ ] Verify two tabs are visible: "Data Structures" and "Problems"
- [ ] Verify "Data Structures" tab is active by default
- [ ] Click "Problems" tab and verify it shows "Problem library coming soon!"
- [ ] Click back to "Data Structures" tab

### 3. Data Structure Selector Test
- [ ] Verify "Custom Code" card is displayed
- [ ] Verify 4 data structures are listed:
  - 📚 Stack (LIFO - Last In First Out)
  - 🚶 Queue (FIFO - First In First Out)
  - ↔️ Deque (Double-Ended Queue)
  - ⭐ Priority Queue (Priority-Based Queue)
- [ ] Click each data structure and verify:
  - Card becomes highlighted/active
  - Code editor updates with appropriate starter code
  - Input fields update for the structure
  - Description updates in visualization area

### 4. Stack Starter Code Test
- [ ] Select Stack data structure
- [ ] Verify starter code includes:
  - `trace.push()`, `trace.pop()`, `trace.peek()` comments
  - Example: Reverse a string using stack
- [ ] Verify input field: "Text to Reverse" with default "Hello"

### 5. Queue Starter Code Test
- [ ] Select Queue data structure
- [ ] Verify starter code includes:
  - `trace.enqueue()`, `trace.dequeue()`, `trace.peek()` comments
  - Example: Simple task scheduling
- [ ] Verify input field: "Tasks (comma-separated)" with default "Task1,Task2,Task3"

### 6. Deque Starter Code Test
- [ ] Select Deque data structure
- [ ] Verify starter code includes:
  - `trace.pushFront()`, `trace.pushBack()`, `trace.popFront()`, `trace.popBack()` comments
  - Example: Palindrome checker
- [ ] Verify input field: "Text to Check" with default "racecar"

### 7. Priority Queue Starter Code Test
- [ ] Select Priority Queue data structure
- [ ] Verify starter code includes:
  - `trace.insert()`, `trace.extractMax()`, `trace.extractMin()` comments
  - Example: Task priority scheduling
- [ ] Verify input field: "Tasks (name:priority, comma-separated)" with default "Email:3,Meeting:5,Code:4"

### 8. Editor Integration Test
- [ ] Verify CodeEditor component displays the code
- [ ] Edit some code and verify changes are saved in state
- [ ] Switch between data structures and verify code updates

### 9. Input Panel Test
- [ ] Verify InputPanel component displays input fields
- [ ] Change input values and verify they update
- [ ] Switch between data structures and verify inputs reset to defaults

### 10. Step Controls Test
- [ ] Verify StepControls component is displayed
- [ ] Verify "Visualize" button is present
- [ ] Click "Visualize" button
- [ ] Verify error message: "Stack/Queue tracer not yet implemented..."
- [ ] This is expected behavior until tracer is integrated

### 11. Visualization Canvas Test
- [ ] Verify empty state is displayed initially with:
  - 🔍 icon
  - "Ready to Visualize" message
  - Tip box with trace method instructions
- [ ] Verify tip box shows correct methods for each data structure:
  - Stack: push, pop, peek
  - Queue: enqueue, dequeue, peek
  - Deque: pushFront, pushBack, popFront, popBack
  - Priority Queue: insert, extractMax, extractMin

### 12. Legend Test
- [ ] Legend should not be visible initially (trace.length === 0)
- [ ] After tracer integration, legend should show:
  - Element (default color)
  - Top/Front (primary accent)
  - Current Operation (warning color)

### 13. Responsive Behavior Test
- [ ] Resize browser window
- [ ] Verify sidebar remains functional
- [ ] Verify tabs remain clickable
- [ ] Verify layout adapts properly

### 14. State Management Test
- [ ] Select Stack, modify code
- [ ] Switch to Queue
- [ ] Switch back to Stack
- [ ] Verify code reset to Stack starter (not custom modifications)
- [ ] This confirms proper state reset on structure change

## Expected Behavior Summary

✅ **Working Features:**
- Navigation to /stack-queue route
- Navbar link highlighting
- Sidebar with dual tabs
- Data structure selector (4 types)
- Starter code templates for each structure
- Dynamic input fields per structure
- CodeEditor integration
- InputPanel integration
- StepControls integration
- Empty state visualization
- Legend placeholder

⏳ **Not Yet Implemented (By Design):**
- Stack/Queue tracer execution (next task)
- StackQueueCanvas component (next task)
- Actual visualization rendering (next task)
- Problems library (future enhancement)

## Notes for Next Tasks

This component is ready for:
1. StackQueueCanvas component integration
2. stackQueueTracer.js implementation
3. Connecting trace execution to visualization

The page structure follows GraphPage pattern and reuses existing components (CodeEditor, InputPanel, StepControls) as required.

## Test Result
- [ ] All navigation tests passed
- [ ] All structure selector tests passed
- [ ] All starter code tests passed
- [ ] All UI component tests passed
- [ ] Ready for tracer integration

## Browser Console Check
- [ ] No console errors on page load
- [ ] No console errors when switching structures
- [ ] No console errors when clicking tabs
- [ ] No console errors when clicking visualize (except expected "not implemented" error)
