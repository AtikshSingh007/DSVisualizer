/**
 * Graph Tracing Engine
 * 
 * Parses adjacency list from user code and traces graph algorithm execution.
 * Tracks visited nodes, edges traversed, and algorithm steps.
 */

export function createGraphTracer() {
  const trace = [];           // ordered list of operations
  let adjacencyList = null;   // parsed graph structure
  let isTracing = true;
  let currentOperation = null;

  // Parse adjacency list from various formats
  function parseAdjacencyList(input) {
    // Handle different formats:
    // 1. Array of arrays: [[1,2], [0,3], [0], [1]]
    // 2. Object/Map: {0: [1,2], 1: [0,3], ...}
    // 3. Array with nested arrays: [[], [2,3], [1], [1]]
    
    const graph = { nodes: new Set(), edges: [] };
    
    if (Array.isArray(input)) {
      input.forEach((neighbors, node) => {
        if (neighbors && (Array.isArray(neighbors) || typeof neighbors === 'object')) {
          graph.nodes.add(node);
          const neighborArray = Array.isArray(neighbors) ? neighbors : Object.values(neighbors);
          neighborArray.forEach(neighbor => {
            if (typeof neighbor === 'number' || !isNaN(Number(neighbor))) {
              const n = Number(neighbor);
              graph.nodes.add(n);
              graph.edges.push({ from: node, to: n });
            } else if (typeof neighbor === 'object' && neighbor !== null) {
              // Handle weighted edges: {node: 1, weight: 5} or [1, 5]
              const targetNode = neighbor.node !== undefined ? neighbor.node : 
                                Array.isArray(neighbor) ? neighbor[0] : neighbor.to;
              const weight = neighbor.weight !== undefined ? neighbor.weight : 
                            Array.isArray(neighbor) && neighbor.length > 1 ? neighbor[1] : 1;
              if (targetNode !== undefined) {
                graph.nodes.add(targetNode);
                graph.edges.push({ from: node, to: targetNode, weight });
              }
            }
          });
        }
      });
    } else if (typeof input === 'object' && input !== null) {
      Object.entries(input).forEach(([node, neighbors]) => {
        const nodeNum = Number(node);
        graph.nodes.add(nodeNum);
        const neighborArray = Array.isArray(neighbors) ? neighbors : [neighbors];
        neighborArray.forEach(neighbor => {
          if (typeof neighbor === 'number' || !isNaN(Number(neighbor))) {
            const n = Number(neighbor);
            graph.nodes.add(n);
            graph.edges.push({ from: nodeNum, to: n });
          } else if (typeof neighbor === 'object' && neighbor !== null) {
            const targetNode = neighbor.node !== undefined ? neighbor.node : 
                              Array.isArray(neighbor) ? neighbor[0] : neighbor.to;
            const weight = neighbor.weight !== undefined ? neighbor.weight : 
                          Array.isArray(neighbor) && neighbor.length > 1 ? neighbor[1] : 1;
            if (targetNode !== undefined) {
              graph.nodes.add(targetNode);
              graph.edges.push({ from: nodeNum, to: targetNode, weight });
            }
          }
        });
      });
    }
    
    return {
      nodes: Array.from(graph.nodes).sort((a, b) => a - b),
      edges: graph.edges,
      adjacencyList: input
    };
  }

  // Create a traced array/object for graph operations
  function createTracedStructure(structure, structureName = 'visited') {
    if (Array.isArray(structure)) {
      return new Proxy(structure, {
        get(target, prop) {
          const idx = Number(prop);
          if (!isNaN(idx) && isTracing && currentOperation) {
            currentOperation.reads.push({ structure: structureName, index: idx, value: target[idx] });
          }
          if (prop === 'length') return target.length;
          if (prop === Symbol.iterator) return target[Symbol.iterator].bind(target);
          if (typeof target[prop] === 'function') {
            return target[prop].bind(target);
          }
          return target[prop];
        },
        set(target, prop, value) {
          const idx = Number(prop);
          if (!isNaN(idx) && isTracing) {
            trace.push({
              type: 'write',
              structure: structureName,
              index: idx,
              value,
              step: trace.length,
              timestamp: Date.now()
            });
            if (currentOperation) {
              currentOperation.writes.push({ structure: structureName, index: idx, value });
            }
          }
          target[prop] = value;
          return true;
        }
      });
    } else if (typeof structure === 'object' && structure !== null) {
      return new Proxy(structure, {
        get(target, prop) {
          if (isTracing && currentOperation && prop in target) {
            currentOperation.reads.push({ structure: structureName, key: prop, value: target[prop] });
          }
          return target[prop];
        },
        set(target, prop, value) {
          if (isTracing) {
            trace.push({
              type: 'write',
              structure: structureName,
              key: prop,
              value,
              step: trace.length,
              timestamp: Date.now()
            });
            if (currentOperation) {
              currentOperation.writes.push({ structure: structureName, key: prop, value });
            }
          }
          target[prop] = value;
          return true;
        }
      });
    }
    return structure;
  }

  // Trace node visit
  function visitNode(node, metadata = {}) {
    if (isTracing) {
      trace.push({
        type: 'visit',
        node,
        ...metadata,
        step: trace.length,
        timestamp: Date.now()
      });
    }
  }

  // Trace edge traversal
  function traverseEdge(from, to, metadata = {}) {
    if (isTracing) {
      trace.push({
        type: 'traverse',
        from,
        to,
        ...metadata,
        step: trace.length,
        timestamp: Date.now()
      });
    }
  }

  // Execute user code with graph tracing
  function execute(code, inputs) {
    // Reset state
    trace.length = 0;
    isTracing = true;
    adjacencyList = null;
    currentOperation = null;

    try {
      // Extract adjacency list from inputs or code
      let graph = inputs.adjacencyList || inputs.graph || null;
      
      if (!graph) {
        // Try to find adjacency list in code (multi-line support)
        const adjListMatch = code.match(/const\s+(?:graph|adjacencyList|adj)\s*=\s*(\[[\s\S]*?\]);/);
        if (adjListMatch) {
          try {
            graph = eval(adjListMatch[1]);
          } catch (e) {
            // If eval fails, user needs to pass graph via inputs or return it
            console.warn('Could not parse adjacency list from code:', e);
          }
        }
      }

      if (graph) {
        adjacencyList = parseAdjacencyList(graph);
        
        // Record initial graph structure
        trace.push({
          type: 'init',
          graph: adjacencyList,
          step: trace.length,
          timestamp: Date.now()
        });
      }

      // Create user function with tracing utilities
      const userFn = new Function(
        'graph',
        'inputs',
        'visitNode',
        'traverseEdge',
        'createTracedStructure',
        `
        ${code}
        return solve(graph, inputs, visitNode, traverseEdge, createTracedStructure);
        `
      );

      const result = userFn(
        adjacencyList ? adjacencyList.adjacencyList : graph,
        inputs,
        visitNode,
        traverseEdge,
        createTracedStructure
      );

      isTracing = false;

      // If result contains adjacencyList, use it to build the graph
      if (result && result.adjacencyList && !adjacencyList) {
        adjacencyList = parseAdjacencyList(result.adjacencyList);
      }

      return {
        success: true,
        trace: [...trace],
        graph: adjacencyList,
        result
      };
    } catch (err) {
      isTracing = false;
      return {
        success: false,
        error: err.message,
        trace: [...trace],
        graph: adjacencyList
      };
    }
  }

  return { 
    execute, 
    parseAdjacencyList,
    visitNode,
    traverseEdge,
    createTracedStructure
  };
}

export default createGraphTracer;
