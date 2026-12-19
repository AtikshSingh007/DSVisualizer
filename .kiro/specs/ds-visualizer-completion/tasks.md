# Tasks: DSVisualizer Feature Completion

## Phase 1: Tree Visualizer 🌳

- [x] 1.1 Create TreePage component structure
  - Create `client/src/pages/TreePage.jsx` following GraphPage pattern
  - Add state management for tree operations
  - Add routing in `App.jsx` for `/tree` path
  - Test navigation works

- [x] 1.2 Implement treeTracer.js engine
  - Create `client/src/engine/treeTracer.js`
  - Implement TreeNode class (with support for BST, AVL, RB tree)
  - Implement traced insert/delete/traverse operations
  - Add helper functions for user code (insertNode, deleteNode, traverse, rotate)
  - Return trace with tree structure snapshots

- [x] 1.3 Implement TreeCanvas component
  - Create `client/src/components/TreeCanvas.jsx`
  - Implement tree layout algorithm (Reingold-Tilford or simplified)
  - Render tree nodes and edges with SVG
  - Add color coding for node states (inserting, deleting, traversing)
  - Handle empty state display

- [x] 1.4 Add treeProblems.js with pre-built problems
  - Create `client/src/engine/treeProblems.js`
  - Add BST Insert problem
  - Add BST Delete problem
  - Add BST Search problem
  - Add Tree Traversals problem (inorder, preorder, postorder)
  - Add AVL Insert with Balancing problem
  - Add custom code starter template

- [x] 1.5 Add animations and polish for tree visualizer
  - Add CSS transitions for node position changes
  - Add rotation animations for AVL/RB trees
  - Add legend for node states
  - Test all pre-built problems
  - Add error handling for edge cases
  - **Commit:** "feat(tree): implement tree visualizer with BST and AVL support"

---

## Phase 2: Sorting Visualizer 🔄

- [x] 2.1 Create SortingPage component structure
  - Create `client/src/pages/SortingPage.jsx` following GraphPage pattern
  - Add state management for sorting operations
  - Add routing in `App.jsx` for `/sorting` path
  - Add inline algorithm selector (no sidebar)
  - Test navigation works

- [x] 2.2 Implement sortingTracer.js engine
  - Create `client/src/engine/sortingTracer.js`
  - Implement traced array with Proxy for read/write tracking
  - Add helper functions (compare, swap, markSorted, setPivot)
  - Track comparisons and swaps count
  - Return trace with array state snapshots

- [x] 2.3 Implement SortingCanvas component
  - Create `client/src/components/SortingCanvas.jsx`
  - Render array as bar chart (bars proportional to values)
  - Add color coding for bar states (comparing, swapping, sorted, pivot)
  - Display stats (comparisons, swaps, time complexity)
  - Handle empty state display

- [x] 2.4 Add sortingProblems.js with sorting algorithms
  - Create `client/src/engine/sortingProblems.js`
  - Add Bubble Sort
  - Add Selection Sort
  - Add Insertion Sort
  - Add Merge Sort
  - Add Quick Sort
  - Add Heap Sort
  - Add custom code starter template
  - Include time/space complexity info for each

- [x] 2.5 Add animations and polish for sorting visualizer
  - Add smooth CSS transitions for bar height/position changes
  - Add color transitions for state changes
  - Add legend for bar states
  - Test all sorting algorithms
  - Add error handling and input validation
  - **Commit:** "feat(sorting): implement sorting visualizer with 6+ algorithms"

---

## Phase 3: Stack & Queue Visualizer 📚

- [x] 3.1 Create StackQueuePage component structure
  - Create `client/src/pages/StackQueuePage.jsx` following GraphPage pattern
  - Add state management for data structure operations
  - Add routing in `App.jsx` for `/stack-queue` path
  - Add data structure type selector (stack, queue, deque, priority queue)
  - Test navigation works

- [x] 3.2 Implement stackQueueTracer.js engine
  - Create `client/src/engine/stackQueueTracer.js`
  - Implement TracedStack class with push/pop/peek operations
  - Implement TracedQueue class with enqueue/dequeue/peek operations
  - Implement TracedDeque class with pushFront/pushBack/popFront/popBack
  - Implement TracedPriorityQueue class (min-heap based)
  - Return trace with structure state snapshots

- [x] 3.3 Implement StackQueueCanvas component
  - Create `client/src/components/StackQueueCanvas.jsx`
  - Render stack as vertical stack of boxes
  - Render queue as horizontal row with front/rear indicators
  - Render deque as horizontal row with arrows on both ends
  - Render priority queue as heap tree or array view
  - Add operation animations (slide-in, fade-out)
  - Handle empty state display

- [x] 3.4 Add stackQueueProblems.js with pre-built problems
  - Create `client/src/engine/stackQueueProblems.js`
  - Add Stack Operations problem
  - Add Balanced Parentheses problem (stack)
  - Add Queue Operations problem
  - Add Deque Operations problem
  - Add Priority Queue Operations problem
  - Add custom code starter template

- [x] 3.5 Add animations and polish for stack/queue visualizer
  - Add smooth transitions for element insertion/removal
  - Add color coding for active operations
  - Add legend for different data structures
  - Test all pre-built problems
  - Add error handling for edge cases (pop from empty stack, etc.)
  - **Commit:** "feat(stack-queue): implement stack and queue data structure visualizer"

---

## Phase 4: Linked List Visualizer 🔗

- [x] 4.1 Create LinkedListPage component structure
  - Create `client/src/pages/LinkedListPage.jsx` following GraphPage pattern
  - Add state management for linked list operations
  - Add routing in `App.jsx` for `/linked-list` path
  - Add list type selector (singly, doubly, circular)
  - Test navigation works

- [x] 4.2 Implement linkedListTracer.js engine
  - Create `client/src/engine/linkedListTracer.js`
  - Implement ListNode and DoublyListNode classes
  - Add helper functions (insertHead, insertTail, deleteHead, deleteTail, search, reverse)
  - Track pointer changes and node operations
  - Return trace with list state snapshots

- [x] 4.3 Implement LinkedListCanvas component
  - Create `client/src/components/LinkedListCanvas.jsx`
  - Render nodes as rectangles with values
  - Render pointers as SVG arrows
  - Add horizontal layout with auto-spacing
  - Add color coding for node states (inserting, deleting, current)
  - Show head/tail pointers
  - Handle empty state display

- [x] 4.4 Add linkedListProblems.js with pre-built problems
  - Create `client/src/engine/linkedListProblems.js`
  - Add Singly Linked List Insert & Delete problem
  - Add Reverse Linked List problem
  - Add Detect Cycle problem (Floyd's algorithm)
  - Add Doubly Linked List Operations problem
  - Add Merge Two Sorted Lists problem
  - Add custom code starter template

- [x] 4.5 Add animations and polish for linked list visualizer
  - Add smooth pointer transition animations
  - Add node insertion/deletion animations
  - Add legend for node and pointer states
  - Test all pre-built problems
  - Add error handling for edge cases
  - **Commit:** "feat(linked-list): implement linked list visualizer with pointer animations"

---

## Phase 5: Integration & Polish 🎨

- [x] 5.1 Update Home.jsx to enable all visualizers
  - Change status from 'coming-soon' to 'available' for all 4 new visualizers
  - Update links to point to actual routes
  - Test that all cards are clickable and navigate correctly
  - **Commit:** "feat(home): enable all visualizer cards on home page"

- [x] 5.2 Update Navbar.jsx with navigation links
  - Add dropdown or inline links for all 6 visualizers
  - Ensure active state highlighting works
  - Test navigation from navbar
  - **Commit:** "feat(navbar): add navigation links for all visualizers"

- [x] 5.3 Update README.md with complete feature list
  - Add sections for Tree Visualizer
  - Add sections for Sorting Visualizer
  - Add sections for Stack & Queue Visualizer
  - Add sections for Linked List Visualizer
  - Update feature checklist to show all as complete
  - Add usage examples for each visualizer
  - **Commit:** "docs: update README with all visualizer features"

- [~] 5.4 Final testing and bug fixes
  - Test all visualizers on different browsers (Chrome, Firefox, Safari)
  - Test responsive layout (desktop, tablet)
  - Fix any visual inconsistencies
  - Test error handling across all visualizers
  - Verify animations are smooth
  - **Commit:** "fix: final polish and cross-browser compatibility fixes"

- [~] 5.5 Push to remote repository
  - Verify all commits are properly formatted
  - Review commit history for clarity
  - Push all branches to origin
  - Verify deployment on Netlify/Render (if configured)
  - **Commit:** N/A (push only)
