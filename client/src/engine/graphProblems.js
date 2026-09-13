/**
 * Sample Graph Problems with Code Templates
 */

const graphProblems = [
  {
    id: 'bfs',
    title: 'Breadth-First Search',
    difficulty: 'easy',
    category: 'traversal',
    description: 'Traverse the graph level by level starting from a source node.',
    approach: 'Use a queue to visit nodes level by level. Mark nodes as visited to avoid cycles.',
    inputFields: [
      { name: 'n', label: 'Number of Nodes', type: 'number', defaultValue: 6 },
      { name: 'start', label: 'Start Node', type: 'number', defaultValue: 0 }
    ],
    code: `function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  const { n, start } = inputs;
  
  // Define adjacency list (you can modify this)
  const adjacencyList = [
    [1, 2],       // Node 0 connects to 1, 2
    [0, 3, 4],    // Node 1 connects to 0, 3, 4
    [0, 4],       // Node 2 connects to 0, 4
    [1, 5],       // Node 3 connects to 1, 5
    [1, 2, 5],    // Node 4 connects to 1, 2, 5
    [3, 4]        // Node 5 connects to 3, 4
  ];
  
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  const queue = [start];
  visited[start] = true;
  visitNode(start, { type: 'start' });
  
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
}`
  },
  {
    id: 'dfs',
    title: 'Depth-First Search',
    difficulty: 'easy',
    category: 'traversal',
    description: 'Traverse the graph by going as deep as possible before backtracking.',
    approach: 'Use recursion or a stack to visit nodes depth-first. Track visited nodes.',
    inputFields: [
      { name: 'n', label: 'Number of Nodes', type: 'number', defaultValue: 6 },
      { name: 'start', label: 'Start Node', type: 'number', defaultValue: 0 }
    ],
    code: `function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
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
  
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  
  function dfs(node) {
    visited[node] = true;
    visitNode(node, { type: 'visiting' });
    
    for (const neighbor of adjacencyList[node]) {
      traverseEdge(node, neighbor);
      if (!visited[neighbor]) {
        dfs(neighbor);
      }
    }
  }
  
  dfs(start);
  return { visited, adjacencyList };
}`
  },
  {
    id: 'dijkstra',
    title: "Dijkstra's Shortest Path",
    difficulty: 'medium',
    category: 'shortest-path',
    description: 'Find the shortest path from a source node to all other nodes in a weighted graph.',
    approach: 'Use a priority queue to always process the node with smallest distance. Update distances as you discover shorter paths.',
    inputFields: [
      { name: 'n', label: 'Number of Nodes', type: 'number', defaultValue: 5 },
      { name: 'start', label: 'Start Node', type: 'number', defaultValue: 0 }
    ],
    code: `function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  const { n, start } = inputs;
  
  // Weighted adjacency list: [neighbor, weight]
  const adjacencyList = [
    [[1, 4], [2, 1]],           // Node 0
    [[0, 4], [3, 1], [2, 2]],   // Node 1
    [[0, 1], [1, 2], [3, 5]],   // Node 2
    [[1, 1], [2, 5], [4, 3]],   // Node 3
    [[3, 3]]                     // Node 4
  ];
  
  const dist = createTracedStructure(new Array(n).fill(Infinity), 'distance');
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  
  dist[start] = 0;
  
  for (let i = 0; i < n; i++) {
    // Find unvisited node with minimum distance
    let minDist = Infinity;
    let u = -1;
    
    for (let j = 0; j < n; j++) {
      if (!visited[j] && dist[j] < minDist) {
        minDist = dist[j];
        u = j;
      }
    }
    
    if (u === -1) break;
    
    visited[u] = true;
    visitNode(u, { type: 'processing', distance: dist[u] });
    
    // Update distances to neighbors
    for (const [neighbor, weight] of adjacencyList[u]) {
      traverseEdge(u, neighbor, { weight });
      const newDist = dist[u] + weight;
      if (newDist < dist[neighbor]) {
        dist[neighbor] = newDist;
      }
    }
  }
  
  return { dist, visited, adjacencyList };
}`
  },
  {
    id: 'cycle-detection',
    title: 'Cycle Detection (DFS)',
    difficulty: 'medium',
    category: 'graph-properties',
    description: 'Detect if a directed graph contains a cycle using DFS.',
    approach: 'Track nodes in three states: unvisited, visiting (in current DFS path), and visited. A back edge to a "visiting" node indicates a cycle.',
    inputFields: [
      { name: 'n', label: 'Number of Nodes', type: 'number', defaultValue: 4 }
    ],
    code: `function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  const { n } = inputs;
  
  // Directed graph with a cycle: 0→1→2→3→1
  const adjacencyList = [
    [1],      // 0 → 1
    [2],      // 1 → 2
    [3],      // 2 → 3
    [1]       // 3 → 1 (creates cycle)
  ];
  
  const color = createTracedStructure(new Array(n).fill(0), 'color'); // 0=white, 1=gray, 2=black
  let hasCycle = false;
  
  function dfs(node) {
    color[node] = 1; // Mark as gray (visiting)
    visitNode(node, { type: 'visiting', color: 'gray' });
    
    for (const neighbor of adjacencyList[node]) {
      traverseEdge(node, neighbor);
      
      if (color[neighbor] === 1) {
        // Back edge found - cycle detected
        visitNode(neighbor, { type: 'cycle-detected' });
        hasCycle = true;
        return true;
      } else if (color[neighbor] === 0) {
        if (dfs(neighbor)) return true;
      }
    }
    
    color[node] = 2; // Mark as black (visited)
    visitNode(node, { type: 'visited', color: 'black' });
    return false;
  }
  
  for (let i = 0; i < n; i++) {
    if (color[i] === 0) {
      if (dfs(i)) break;
    }
  }
  
  return { color, hasCycle, adjacencyList };
}`
  },
  {
    id: 'topological-sort',
    title: 'Topological Sort',
    difficulty: 'medium',
    category: 'ordering',
    description: 'Find a linear ordering of nodes in a directed acyclic graph (DAG).',
    approach: 'Use DFS and add nodes to result in post-order (after visiting all descendants).',
    inputFields: [
      { name: 'n', label: 'Number of Nodes', type: 'number', defaultValue: 6 }
    ],
    code: `function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  const { n } = inputs;
  
  // DAG representing course prerequisites
  const adjacencyList = [
    [1, 2],    // Course 0 must be taken before 1 and 2
    [3],       // Course 1 must be taken before 3
    [3, 4],    // Course 2 must be taken before 3 and 4
    [5],       // Course 3 must be taken before 5
    [5],       // Course 4 must be taken before 5
    []         // Course 5 has no prerequisites
  ];
  
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  const result = [];
  
  function dfs(node) {
    visited[node] = true;
    visitNode(node, { type: 'visiting' });
    
    for (const neighbor of adjacencyList[node]) {
      traverseEdge(node, neighbor);
      if (!visited[neighbor]) {
        dfs(neighbor);
      }
    }
    
    // Add to result after visiting all descendants
    result.unshift(node);
    visitNode(node, { type: 'added-to-result', position: 0 });
  }
  
  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      dfs(i);
    }
  }
  
  return { visited, result, adjacencyList };
}`
  },
  {
    id: 'connected-components',
    title: 'Connected Components',
    difficulty: 'easy',
    category: 'graph-properties',
    description: 'Count the number of connected components in an undirected graph.',
    approach: 'Run DFS/BFS from each unvisited node. Each run discovers one component.',
    inputFields: [
      { name: 'n', label: 'Number of Nodes', type: 'number', defaultValue: 7 }
    ],
    code: `function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  const { n } = inputs;
  
  // Graph with 3 components: {0,1,2}, {3,4}, {5,6}
  const adjacencyList = [
    [1, 2],    // Component 1
    [0, 2],
    [0, 1],
    [4],       // Component 2
    [3],
    [6],       // Component 3
    [5]
  ];
  
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  const component = createTracedStructure(new Array(n).fill(-1), 'component');
  let componentCount = 0;
  
  function dfs(node, comp) {
    visited[node] = true;
    component[node] = comp;
    visitNode(node, { type: 'visiting', component: comp });
    
    for (const neighbor of adjacencyList[node]) {
      traverseEdge(node, neighbor);
      if (!visited[neighbor]) {
        dfs(neighbor, comp);
      }
    }
  }
  
  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      visitNode(i, { type: 'new-component', component: componentCount });
      dfs(i, componentCount);
      componentCount++;
    }
  }
  
  return { visited, component, componentCount, adjacencyList };
}`
  }
];

export default graphProblems;
