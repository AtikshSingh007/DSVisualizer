# DSVisualizer

An interactive data structure and algorithm visualizer built with the MERN stack. Visualize dynamic programming, graph algorithms, trees, and more — step by step.

## ✨ Features

### 📊 **DP Visualizer**
- Visualize dynamic programming arrays with automatic dependency tracking
- 10+ CSES problems including Dice Combinations, Edit Distance, and more
- Support for 1D and 2D DP tables
- Custom code mode - write and visualize your own DP solutions

### 📈 **Graph Visualizer** (NEW!)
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
- Step-by-step playback with adjustable speed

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

### Adjacency List Formats Supported

The graph tracer automatically parses various adjacency list formats:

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

## Tech Stack

| Layer    | Tech                     |
|----------|--------------------------|
| Frontend | React, Vite              |
| Backend  | Node.js, Express         |
| Database | MongoDB, Mongoose        |
| DevTools | Nodemon, Concurrently    |

## API Endpoints

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/health           | Health check         |
| GET    | /api/problems         | List all problems    |
| GET    | /api/problems/:slug   | Get problem by slug  |
| POST   | /api/problems         | Create a problem     |