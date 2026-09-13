# Graph Visualizer Guide

## Overview

The Graph Visualizer allows you to visualize graph algorithms by parsing adjacency lists from your code and tracking node visits and edge traversals in real-time.

## Key Features

✅ **Automatic Adjacency List Parsing** - Define your graph structure directly in code  
✅ **Multiple Algorithms** - BFS, DFS, Dijkstra, Cycle Detection, Topological Sort, and more  
✅ **Step-by-step Visualization** - Watch your algorithm execute node by node  
✅ **Adjustable Playback Speed** - Control how fast the visualization runs  
✅ **Custom Code Mode** - Write and test your own graph algorithms  

## How It Works

### 1. Define Your Adjacency List

Inside the `solve` function, define your graph as an adjacency list:

```javascript
// Simple unweighted graph
const adjacencyList = [
  [1, 2],       // Node 0 → [1, 2]
  [0, 3, 4],    // Node 1 → [0, 3, 4]
  [0, 4],       // Node 2 → [0, 4]
  [1, 5],       // Node 3 → [1, 5]
  [1, 2, 5],    // Node 4 → [1, 2, 5]
  [3, 4]        // Node 5 → [3, 4]
];
```

### 2. Use Tracing Functions

The visualizer provides helper functions to track your algorithm:

#### `visitNode(node, metadata)`
Call this when you visit a node:
```javascript
visitNode(0, { type: 'start' });
visitNode(currentNode, { type: 'processing' });
```

#### `traverseEdge(from, to, metadata)`
Call this when traversing an edge:
```javascript
traverseEdge(node, neighbor);
traverseEdge(u, v, { weight: 5 });
```

#### `createTracedStructure(structure, name)`
Wrap arrays/objects you want to track:
```javascript
const visited = createTracedStructure(new Array(n).fill(false), 'visited');
const distance = createTracedStructure(new Array(n).fill(Infinity), 'distance');
```

## Adjacency List Formats

The parser supports multiple formats:

### Format 1: Simple Array of Arrays (Unweighted)
```javascript
const adjacencyList = [
  [1, 2],      // Node 0 connects to 1, 2
  [0, 3],      // Node 1 connects to 0, 3
  [0, 3],      // Node 2 connects to 0, 3
  [1, 2]       // Node 3 connects to 1, 2
];
```

### Format 2: Weighted Edges (Nested Arrays)
```javascript
const adjacencyList = [
  [[1, 4], [2, 1]],           // Node 0 → Node 1 (weight 4), Node 2 (weight 1)
  [[0, 4], [3, 1], [2, 2]],   // Node 1 → ...
  [[0, 1], [1, 2], [3, 5]],
  [[1, 1], [2, 5], [4, 3]],
  [[3, 3]]
];
```

### Format 3: Weighted Edges (Objects)
```javascript
const adjacencyList = [
  [{node: 1, weight: 4}, {node: 2, weight: 1}],
  [{node: 0, weight: 4}, {node: 3, weight: 1}],
  // ...
];
```

## Example: Breadth-First Search (BFS)

```javascript
function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  const { n, start } = inputs;
  
  // Define adjacency list
  const adjacencyList = [
    [1, 2],
    [0, 3, 4],
    [0, 4],
    [1, 5],
    [1, 2, 5],
    [3, 4]
  ];
  
  // Create tracked visited array
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  const queue = [start];
  
  // Mark start as visited
  visited[start] = true;
  visitNode(start, { type: 'start' });
  
  // BFS loop
  while (queue.length > 0) {
    const node = queue.shift();
    visitNode(node, { type: 'processing' });
    
    for (const neighbor of adjacencyList[node]) {
      traverseEdge(node, neighbor);
      
      if (!visited[neighbor]) {
        visited[neighbor] = true;
        visitNode(neighbor, { type: 'discovered' });
        queue.push(neighbor);
      }
    }
  }
  
  return { visited, adjacencyList };
}
```

## Example: Dijkstra's Algorithm

```javascript
function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  const { n, start } = inputs;
  
  // Weighted adjacency list
  const adjacencyList = [
    [[1, 4], [2, 1]],
    [[0, 4], [3, 1], [2, 2]],
    [[0, 1], [1, 2], [3, 5]],
    [[1, 1], [2, 5], [4, 3]],
    [[3, 3]]
  ];
  
  const dist = createTracedStructure(new Array(n).fill(Infinity), 'distance');
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  
  dist[start] = 0;
  
  for (let i = 0; i < n; i++) {
    // Find unvisited node with minimum distance
    let u = -1;
    let minDist = Infinity;
    
    for (let j = 0; j < n; j++) {
      if (!visited[j] && dist[j] < minDist) {
        minDist = dist[j];
        u = j;
      }
    }
    
    if (u === -1) break;
    
    visited[u] = true;
    visitNode(u, { type: 'processing', distance: dist[u] });
    
    // Relax edges
    for (const [neighbor, weight] of adjacencyList[u]) {
      traverseEdge(u, neighbor, { weight });
      const newDist = dist[u] + weight;
      if (newDist < dist[neighbor]) {
        dist[neighbor] = newDist;
      }
    }
  }
  
  return { dist, visited, adjacencyList };
}
```

## Tips for Best Results

1. **Define adjacency list explicitly** - The parser looks for arrays in your code
2. **Use helper functions** - `visitNode()` and `traverseEdge()` make visualization automatic
3. **Wrap data structures** - Use `createTracedStructure()` for arrays you want to track
4. **Return the adjacency list** - Include it in your return statement for visualization
5. **Start simple** - Try the provided examples before writing complex algorithms

## Visualization Controls

- **▶️ Play** - Start automatic playback
- **⏸️ Pause** - Pause the visualization
- **⏮️ Step Back** - Go to previous step
- **⏭️ Step Forward** - Go to next step
- **↻ Reset** - Go back to the beginning
- **Speed Slider** - Adjust playback speed (100ms - 1000ms per step)

## Graph Layout

- **Small graphs (≤12 nodes)**: Circular layout for clear structure
- **Large graphs (>12 nodes)**: Grid layout for better space utilization

## Color Legend

- 🟦 **Gray** - Unvisited node
- 🟪 **Purple** - Visited node
- 🟨 **Yellow** - Currently processing node
- 🟪 **Purple edge** - Traversed edge
- ➡️ **Arrow** - Directed edge (automatically drawn)

## Common Issues

### Issue: Graph not showing
**Solution**: Make sure you're returning an object with `adjacencyList`:
```javascript
return { visited, adjacencyList };
```

### Issue: Nodes not highlighting
**Solution**: Call `visitNode(node)` in your algorithm when processing nodes

### Issue: Edges not visible
**Solution**: Call `traverseEdge(from, to)` when moving between nodes

## Pre-built Algorithms

The visualizer comes with 6 pre-built algorithms:

1. **Breadth-First Search (BFS)** - Level-by-level traversal
2. **Depth-First Search (DFS)** - Go deep then backtrack
3. **Dijkstra's Shortest Path** - Find shortest paths in weighted graphs
4. **Cycle Detection** - Detect cycles in directed graphs using DFS
5. **Topological Sort** - Linear ordering of DAG nodes
6. **Connected Components** - Find disconnected parts of a graph

Each example includes detailed comments and can be modified to test different inputs!

## Need Help?

- Check the example problems in the sidebar
- Look at the console for any errors in your code
- Make sure your adjacency list format is correct
- Test with a small graph first (3-5 nodes)

Happy visualizing! 🚀
