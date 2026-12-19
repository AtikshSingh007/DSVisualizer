# DSVisualizer

An interactive data structure and algorithm visualizer built with the MERN stack. Visualize sorting algorithms, linked lists, trees, stacks, queues, graphs, and dynamic programming — step by step with real-time animations.

## ✨ Features

### 📊 **Sorting Visualizer**
- Visualize classic sorting algorithms with animated bar charts
- Algorithms included:
  - **Bubble Sort** - Simple comparison-based algorithm
  - **Selection Sort** - Find minimum and place in position
  - **Insertion Sort** - Build sorted array one element at a time
  - **Merge Sort** - Divide and conquer approach
  - **Quick Sort** - Efficient partitioning algorithm
  - **Heap Sort** - Heap-based sorting
- Real-time statistics tracking (comparisons, swaps, array accesses)
- Time and space complexity indicators
- Step-by-step playback with adjustable speed
- Color-coded visualization for comparing, swapping, and sorted elements

### 🔗 **Linked List Visualizer**
- Interactive visualization of linked list operations
- Support for three list types:
  - **Singly Linked List** - Forward-only traversal
  - **Doubly Linked List** - Bidirectional traversal
  - **Circular Linked List** - Loops back to head
- Operations included:
  - Insert at head, tail, or specific position
  - Delete from head, tail, or by value
  - Reverse list
  - Detect cycles
  - Find middle element
  - Merge sorted lists
- Visual node tracking with pointer animations
- Current, modified, and target node highlighting

### 🌳 **Tree Visualizer**
- Hierarchical tree visualization with automatic layout
- Tree types supported:
  - **Binary Search Tree (BST)** - Ordered binary tree
  - **AVL Tree** - Self-balancing BST
- Algorithms included:
  - Insert and delete nodes
  - Search for values
  - Tree traversals (inorder, preorder, postorder, level-order)
  - AVL rotations (left, right, left-right, right-left)
- Custom code mode - write your own tree algorithms
- Real-time node state tracking (visited, current, inserting, deleting, rotating)
- Automatic tree balancing visualization for AVL trees

### 📚 **Stack & Queue Visualizer**
- Visualize linear data structures with LIFO/FIFO behavior
- Structures supported:
  - **Stack** - Last In, First Out (LIFO)
  - **Queue** - First In, First Out (FIFO)
  - **Deque** - Double-ended queue
  - **Priority Queue** - Heap-based priority extraction
- Classic problems included:
  - Balanced parentheses checker
  - Next greater element
  - Queue using stacks
  - Stack using queues
  - Sliding window maximum
- Animated push/pop and enqueue/dequeue operations
- Color-coded element states (inserting, removing, active)

### 📈 **Graph Visualizer**
- Interactive graph visualization with adjacency list parsing
- Algorithms included:
  - **BFS** (Breadth-First Search)
  - **DFS** (Depth-First Search)
  - **Dijkstra's Shortest Path**
  - **Cycle Detection**
  - **Topological Sort**
  - **Connected Components**
- Real-time node visit and edge traversal tracking
- Custom code mode - define your own adjacency lists and algorithms
- Automatic graph layout (circular for small graphs, grid for larger ones)
- Support for weighted and unweighted graphs
- Step-by-step playback with adjustable speed

### 🎯 **Dynamic Programming Visualizer**
- Visualize DP state transitions with automatic dependency tracking
- 10+ CSES problems including:
  - Dice Combinations
  - Minimizing Coins
  - Coin Combinations I & II
  - Edit Distance
  - Rectangle Cutting
  - Money Sums
  - Removal Game
- Support for 1D and 2D DP tables
- Custom code mode - write and visualize your own DP solutions
- Automatic cell dependency tracking and state updates

## Project Structure

```
DSVisualizer/
├── client/          # React frontend (Vite)
├── server/          # Express + MongoDB backend
│   ├── config/      # DB connection
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API routes
│   └── server.js    # Entry point
├── .env.example     # Environment variable template
├── .gitignore
└── package.json     # Root scripts (runs both client + server)
```

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

### Installation

```bash
# Install all dependencies
npm run install-all

# Copy env template and fill in your values
cp .env.example server/.env
```

### Running Locally

```bash
# Run both client and server concurrently
npm run dev
```

- **Frontend**: http://localhost:5173  
- **Backend API**: http://localhost:5000/api

## 🎮 How to Use

### Sorting Visualizer

1. Navigate to the **Sorting Algorithms** page
2. Select a sorting algorithm from the sidebar (Bubble Sort, Quick Sort, Merge Sort, etc.)
3. Modify the array input if desired (comma-separated values)
4. Click **Visualize** to watch the algorithm sort the array step by step
5. Observe:
   - **Blue bars**: Elements being compared
   - **Red bars**: Elements being swapped
   - **Green bars**: Elements in their final sorted position
6. View real-time statistics: comparisons, swaps, and array accesses
7. Use playback controls to pause, step forward/backward, or adjust animation speed

**Example Array:**
```
64, 34, 25, 12, 22, 11, 90
```

### Linked List Visualizer

1. Navigate to the **Linked List** page
2. Choose your list type:
   - **Singly Linked List** (→) - Forward-only
   - **Doubly Linked List** (⇄) - Bidirectional
   - **Circular Linked List** (↻) - Loops back
3. Select a problem from the sidebar (Insert & Delete, Reverse, Detect Cycle, etc.)
4. Modify input values:
   - Initial list values (comma-separated)
   - Values to insert or delete
5. Click **Visualize** to see operations in action
6. Watch nodes being:
   - **Yellow**: Current node being processed
   - **Purple**: Modified node
   - **Green**: Target node
   - **Gray**: Normal node

**Example Operations:**
```javascript
// Initial list: 10, 20, 30, 40
// Insert 5 at head → 5, 10, 20, 30, 40
// Insert 50 at tail → 5, 10, 20, 30, 40, 50
// Delete head → 10, 20, 30, 40, 50
```

### Tree Visualizer

1. Navigate to the **Tree Visualizer** page
2. Select a tree algorithm (BST Insert, BST Search, AVL Insert, etc.) or "Custom Code"
3. For BST/AVL operations:
   - Enter initial tree values (builds the tree automatically)
   - Specify values to insert, delete, or search
4. For custom code, use available functions:
   ```javascript
   insertNode(root, value, 'bst')     // Insert into BST
   insertNode(root, value, 'avl')     // Insert into AVL (auto-balances)
   deleteNode(root, value, type)      // Delete a node
   searchNode(root, value)            // Search for value
   traverse(root, 'inorder')          // Traverse tree
   rotate(node, 'left')               // Manual rotation
   ```
5. Click **Visualize** to see the tree structure and operations
6. Watch node states:
   - **Gray**: Unvisited
   - **Purple**: Visited
   - **Yellow**: Current
   - **Green**: Inserting
   - **Pink**: Deleting
   - **Blue**: Rotating

**Example BST:**
```
Initial values: 50, 30, 70, 20, 40, 60, 80
Insert: 45
         50
       /    \
      30     70
     / \    /  \
   20  40  60  80
        \
        45
```

### Stack & Queue Visualizer

1. Navigate to the **Stack & Queue** page
2. Select a problem from the sidebar:
   - Stack Operations (push, pop, peek)
   - Balanced Parentheses
   - Next Greater Element
   - Queue Operations
   - Priority Queue
3. Modify input values as needed
4. Click **Visualize** to see operations step by step
5. Observe element states:
   - **Purple**: Normal element
   - **Green**: Element being inserted
   - **Pink**: Element being removed
   - **Yellow**: Active/current element
6. For Stack (LIFO): Last element pushed is first to pop
7. For Queue (FIFO): First element enqueued is first to dequeue
8. For Priority Queue: Elements extracted by priority (min/max heap)

**Example Stack:**
```javascript
Push: 10, 20, 30, 40, 50
Stack: [10, 20, 30, 40, 50] (50 on top)
Pop: → 50
Pop: → 40
Stack: [10, 20, 30] (30 on top)
```

### Graph Visualizer

1. Navigate to the **Graph Visualizer** page
2. Select a pre-built algorithm (BFS, DFS, Dijkstra, etc.) or choose "Custom Code"
3. Define your adjacency list inside the `solve` function:
   ```javascript
   const adjacencyList = [
     [1, 2],       // Node 0 connects to nodes 1 and 2
     [0, 3],       // Node 1 connects to nodes 0 and 3
     [0, 3],       // Node 2 connects to nodes 0 and 3
     [1, 2]        // Node 3 connects to nodes 1 and 2
   ];
   ```
4. Use the provided helper functions:
   - `visitNode(node)` - Highlight when you visit a node
   - `traverseEdge(from, to)` - Highlight edge traversal
   - `createTracedStructure(array, 'name')` - Track array/object changes
5. Click **Visualize** to see your algorithm in action!
6. Use playback controls to step through the execution

**Adjacency List Formats Supported:**

**Unweighted:**
```javascript
[[1, 2], [0, 3], [0, 3], [1, 2]]
```

**Weighted (nested arrays):**
```javascript
[[[1, 4], [2, 1]], [[0, 4], [3, 1]], ...]
```

**Weighted (objects):**
```javascript
[[{node: 1, weight: 4}, {node: 2, weight: 1}], ...]
```

### Dynamic Programming Visualizer

1. Navigate to the **DP Visualizer** page
2. Select a CSES problem or choose "Custom Code"
3. For pre-built problems:
   - Enter the required inputs (n, target, coins, etc.)
4. For custom code, use the tracer API:
   ```javascript
   const dp = createTracedArray(n + 1, 0, 'dp')  // 1D array
   const dp = createTracedArray2D(n, m, 0, 'dp') // 2D array
   dp.read(i)                                     // Track read
   dp.write(i, value)                             // Track write
   ```
5. Click **Visualize** to see DP state transitions
6. Watch cells update with automatic dependency tracking
7. Hover over cells to see dependencies and computation details

**Example - Coin Change:**
```javascript
Coins: [1, 3, 4]
Target: 6
DP[6] = min(DP[5]+1, DP[3]+1, DP[2]+1) = 2
Solution: Use coins [3, 3]
```

## 🚀 Complete Feature Checklist

### Core Visualizers
- ✅ **Sorting Algorithms** - 6 algorithms with comparison tracking
- ✅ **Linked Lists** - Singly, doubly, and circular lists
- ✅ **Trees** - BST and AVL with rotations
- ✅ **Stacks & Queues** - LIFO/FIFO with priority queues
- ✅ **Graphs** - BFS, DFS, Dijkstra, and more
- ✅ **Dynamic Programming** - 10+ CSES problems

### Common Features (All Visualizers)
- ✅ Step-by-step animation with play/pause controls
- ✅ Adjustable playback speed (slow to fast)
- ✅ Step forward/backward navigation
- ✅ Code editor with syntax highlighting
- ✅ Customizable input fields
- ✅ Real-time error handling and validation
- ✅ Visual legends for state colors
- ✅ Responsive design for all screen sizes
- ✅ Custom code mode for advanced users

### Algorithm Coverage
**Sorting:** Bubble, Selection, Insertion, Merge, Quick, Heap  
**Linked Lists:** Insert, Delete, Reverse, Cycle Detection, Merge, Find Middle  
**Trees:** Insert, Delete, Search, Traversals (4 types), AVL Rotations  
**Stack/Queue:** Operations, Balanced Parentheses, Next Greater, Sliding Window  
**Graphs:** BFS, DFS, Dijkstra, Cycle Detection, Topological Sort, Components  
**DP:** Coin Change, Edit Distance, Knapsack, Grid Paths, and more

## Tech Stack

| Layer    | Tech                     |
|----------|--------------------------|
| Frontend | React 18, Vite          |
| Backend  | Node.js, Express         |
| Database | MongoDB, Mongoose        |
| UI       | Custom CSS, Canvas API   |
| DevTools | Nodemon, Concurrently    |

## API Endpoints

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/health           | Health check         |
| GET    | /api/problems         | List all problems    |
| GET    | /api/problems/:slug   | Get problem by slug  |
| POST   | /api/problems         | Create a problem     |