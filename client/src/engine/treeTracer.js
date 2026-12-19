/**
 * Tree Tracing Engine
 * 
 * Traces tree operations (BST, AVL, Red-Black trees) and records
 * insertions, deletions, traversals, and rotations for visualization.
 */

let nodeIdCounter = 0;

// TreeNode class with support for different tree types
class TreeNode {
  constructor(value, type = 'BST') {
    this.id = nodeIdCounter++;
    this.value = value;
    this.left = null;
    this.right = null;
    
    // AVL tree properties
    this.height = 1;
    
    // Red-Black tree properties
    this.color = type === 'RB' ? 'RED' : null;
    this.parent = null;
  }

  // Clone node for snapshots
  clone() {
    const cloned = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    if (this.left) cloned.left = this.left.clone();
    if (this.right) cloned.right = this.right.clone();
    return cloned;
  }
}

export function createTreeTracer() {
  const trace = [];
  let isTracing = true;
  let treeType = 'BST'; // 'BST', 'AVL', 'RB'
  let currentRoot = null;

  // Reset node ID counter for each execution
  function resetNodeIds() {
    nodeIdCounter = 0;
  }

  // Helper to get tree height (for AVL)
  function getHeight(node) {
    return node ? node.height : 0;
  }

  // Helper to update height (for AVL)
  function updateHeight(node) {
    if (node) {
      node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));
    }
  }

  // Helper to get balance factor (for AVL)
  function getBalance(node) {
    return node ? getHeight(node.left) - getHeight(node.right) : 0;
  }

  // Serialize tree for snapshot
  function serializeTree(node) {
    if (!node) return null;
    return {
      id: node.id,
      value: node.value,
      height: node.height,
      color: node.color,
      left: serializeTree(node.left),
      right: serializeTree(node.right)
    };
  }

  // Visit node during traversal
  function visitNode(node, metadata = {}) {
    if (isTracing && node) {
      trace.push({
        type: 'visit',
        node: {
          id: node.id,
          value: node.value,
          height: node.height,
          color: node.color
        },
        ...metadata,
        step: trace.length,
        timestamp: Date.now()
      });
    }
  }

  // Right rotation (for AVL/RB)
  function rotateRight(y) {
    if (!y || !y.left) return y;

    const x = y.left;
    const T2 = x.right;

    // Record rotation before it happens
    if (isTracing) {
      trace.push({
        type: 'rotate',
        direction: 'right',
        pivot: { id: y.id, value: y.value },
        newRoot: { id: x.id, value: x.value },
        treeSnapshot: serializeTree(currentRoot),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    // Perform rotation
    x.right = y;
    y.left = T2;

    // Update heights (AVL)
    updateHeight(y);
    updateHeight(x);

    return x;
  }

  // Left rotation (for AVL/RB)
  function rotateLeft(x) {
    if (!x || !x.right) return x;

    const y = x.right;
    const T2 = y.left;

    // Record rotation before it happens
    if (isTracing) {
      trace.push({
        type: 'rotate',
        direction: 'left',
        pivot: { id: x.id, value: x.value },
        newRoot: { id: y.id, value: y.value },
        treeSnapshot: serializeTree(currentRoot),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    // Perform rotation
    y.left = x;
    x.right = T2;

    // Update heights (AVL)
    updateHeight(x);
    updateHeight(y);

    return y;
  }

  // Insert node (BST/AVL logic)
  function insertNode(root, value, type = 'BST') {
    treeType = type;

    // Record insertion start
    if (isTracing) {
      trace.push({
        type: 'insert_start',
        value,
        treeType: type,
        treeSnapshot: serializeTree(root),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    // Perform insertion
    root = insertRecursive(root, value, type);
    currentRoot = root;

    // Record insertion complete
    if (isTracing) {
      trace.push({
        type: 'insert_complete',
        value,
        treeSnapshot: serializeTree(root),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return root;
  }

  function insertRecursive(node, value, type) {
    // Base case: create new node
    if (!node) {
      const newNode = new TreeNode(value, type);
      
      if (isTracing) {
        trace.push({
          type: 'create_node',
          node: { id: newNode.id, value: newNode.value, color: newNode.color },
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return newNode;
    }

    // Visit current node during insertion
    if (isTracing) {
      trace.push({
        type: 'compare',
        node: { id: node.id, value: node.value },
        insertValue: value,
        step: trace.length,
        timestamp: Date.now()
      });
    }

    // BST insertion logic
    if (value < node.value) {
      node.left = insertRecursive(node.left, value, type);
    } else if (value > node.value) {
      node.right = insertRecursive(node.right, value, type);
    } else {
      // Duplicate values: update or ignore
      return node;
    }

    // Update height for AVL
    updateHeight(node);

    // Balance tree if AVL
    if (type === 'AVL') {
      return balanceAVL(node, value);
    }

    return node;
  }

  // Balance AVL tree after insertion
  function balanceAVL(node, value) {
    const balance = getBalance(node);

    // Left-Left case
    if (balance > 1 && value < node.left.value) {
      return rotateRight(node);
    }

    // Right-Right case
    if (balance < -1 && value > node.right.value) {
      return rotateLeft(node);
    }

    // Left-Right case
    if (balance > 1 && value > node.left.value) {
      node.left = rotateLeft(node.left);
      return rotateRight(node);
    }

    // Right-Left case
    if (balance < -1 && value < node.right.value) {
      node.right = rotateRight(node.right);
      return rotateLeft(node);
    }

    return node;
  }

  // Delete node
  function deleteNode(root, value, type = 'BST') {
    treeType = type;

    // Record deletion start
    if (isTracing) {
      trace.push({
        type: 'delete_start',
        value,
        treeType: type,
        treeSnapshot: serializeTree(root),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    // Perform deletion
    root = deleteRecursive(root, value, type);
    currentRoot = root;

    // Record deletion complete
    if (isTracing) {
      trace.push({
        type: 'delete_complete',
        value,
        treeSnapshot: serializeTree(root),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return root;
  }

  function deleteRecursive(node, value, type) {
    if (!node) return null;

    // Visit current node during deletion
    if (isTracing) {
      trace.push({
        type: 'compare',
        node: { id: node.id, value: node.value },
        deleteValue: value,
        step: trace.length,
        timestamp: Date.now()
      });
    }

    // Find node to delete
    if (value < node.value) {
      node.left = deleteRecursive(node.left, value, type);
    } else if (value > node.value) {
      node.right = deleteRecursive(node.right, value, type);
    } else {
      // Node found: delete it
      
      // Node with only one child or no child
      if (!node.left) {
        if (isTracing) {
          trace.push({
            type: 'delete_node',
            node: { id: node.id, value: node.value },
            replacement: node.right ? { id: node.right.id, value: node.right.value } : null,
            step: trace.length,
            timestamp: Date.now()
          });
        }
        return node.right;
      } else if (!node.right) {
        if (isTracing) {
          trace.push({
            type: 'delete_node',
            node: { id: node.id, value: node.value },
            replacement: node.left ? { id: node.left.id, value: node.left.value } : null,
            step: trace.length,
            timestamp: Date.now()
          });
        }
        return node.left;
      }

      // Node with two children: find inorder successor
      const successor = findMin(node.right);
      
      if (isTracing) {
        trace.push({
          type: 'find_successor',
          node: { id: node.id, value: node.value },
          successor: { id: successor.id, value: successor.value },
          step: trace.length,
          timestamp: Date.now()
        });
      }

      // Copy successor value to current node
      node.value = successor.value;

      // Delete successor
      node.right = deleteRecursive(node.right, successor.value, type);
    }

    // Update height for AVL
    updateHeight(node);

    // Balance tree if AVL
    if (type === 'AVL') {
      return balanceAfterDelete(node);
    }

    return node;
  }

  // Find minimum value node in tree
  function findMin(node) {
    while (node.left) {
      node = node.left;
    }
    return node;
  }

  // Balance AVL tree after deletion
  function balanceAfterDelete(node) {
    const balance = getBalance(node);

    // Left-Left case
    if (balance > 1 && getBalance(node.left) >= 0) {
      return rotateRight(node);
    }

    // Left-Right case
    if (balance > 1 && getBalance(node.left) < 0) {
      node.left = rotateLeft(node.left);
      return rotateRight(node);
    }

    // Right-Right case
    if (balance < -1 && getBalance(node.right) <= 0) {
      return rotateLeft(node);
    }

    // Right-Left case
    if (balance < -1 && getBalance(node.right) > 0) {
      node.right = rotateRight(node.right);
      return rotateLeft(node);
    }

    return node;
  }

  // Traverse tree
  function traverse(root, order = 'inorder') {
    if (isTracing) {
      trace.push({
        type: 'traverse_start',
        order,
        treeSnapshot: serializeTree(root),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    const result = [];

    switch (order.toLowerCase()) {
      case 'inorder':
        inorderTraversal(root, result);
        break;
      case 'preorder':
        preorderTraversal(root, result);
        break;
      case 'postorder':
        postorderTraversal(root, result);
        break;
      case 'levelorder':
      case 'bfs':
        levelOrderTraversal(root, result);
        break;
      default:
        throw new Error(`Unknown traversal order: ${order}`);
    }

    if (isTracing) {
      trace.push({
        type: 'traverse_complete',
        order,
        result,
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return result;
  }

  function inorderTraversal(node, result) {
    if (!node) return;
    inorderTraversal(node.left, result);
    visitNode(node, { traversalType: 'inorder' });
    result.push(node.value);
    inorderTraversal(node.right, result);
  }

  function preorderTraversal(node, result) {
    if (!node) return;
    visitNode(node, { traversalType: 'preorder' });
    result.push(node.value);
    preorderTraversal(node.left, result);
    preorderTraversal(node.right, result);
  }

  function postorderTraversal(node, result) {
    if (!node) return;
    postorderTraversal(node.left, result);
    postorderTraversal(node.right, result);
    visitNode(node, { traversalType: 'postorder' });
    result.push(node.value);
  }

  function levelOrderTraversal(node, result) {
    if (!node) return;

    const queue = [node];
    
    while (queue.length > 0) {
      const current = queue.shift();
      visitNode(current, { traversalType: 'levelorder' });
      result.push(current.value);

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }
  }

  // Search for a node
  function searchNode(root, value) {
    if (isTracing) {
      trace.push({
        type: 'search_start',
        value,
        treeSnapshot: serializeTree(root),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    const result = searchRecursive(root, value);

    if (isTracing) {
      trace.push({
        type: 'search_complete',
        value,
        found: result !== null,
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return result;
  }

  function searchRecursive(node, value) {
    if (!node) return null;

    visitNode(node, { operation: 'search', searchValue: value });

    if (value === node.value) {
      if (isTracing) {
        trace.push({
          type: 'found',
          node: { id: node.id, value: node.value },
          step: trace.length,
          timestamp: Date.now()
        });
      }
      return node;
    }

    if (value < node.value) {
      return searchRecursive(node.left, value);
    } else {
      return searchRecursive(node.right, value);
    }
  }

  // Manual rotation (for educational purposes)
  function rotate(node, direction) {
    if (direction === 'left') {
      return rotateLeft(node);
    } else if (direction === 'right') {
      return rotateRight(node);
    } else {
      throw new Error(`Unknown rotation direction: ${direction}`);
    }
  }

  // Execute user code with tree tracing
  function execute(code, inputs) {
    // Reset state
    trace.length = 0;
    isTracing = true;
    currentRoot = null;
    treeType = inputs.treeType || 'BST';
    resetNodeIds();

    try {
      // Create user function with tracing utilities
      const userFn = new Function(
        'root',
        'inputs',
        'insertNode',
        'deleteNode',
        'searchNode',
        'traverse',
        'rotate',
        `
        ${code}
        return solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate);
        `
      );

      const result = userFn(
        currentRoot, // root starts as null
        inputs,
        insertNode,
        deleteNode,
        searchNode,
        traverse,
        rotate
      );

      isTracing = false;

      return {
        success: true,
        trace: [...trace],
        root: serializeTree(currentRoot || result?.root || result),
        treeType,
        result
      };
    } catch (err) {
      isTracing = false;
      return {
        success: false,
        error: err.message,
        stack: err.stack,
        trace: [...trace],
        root: serializeTree(currentRoot),
        treeType
      };
    }
  }

  return {
    execute,
    TreeNode,
    insertNode,
    deleteNode,
    traverse,
    searchNode,
    rotate,
    visitNode,
    serializeTree
  };
}

export { TreeNode };
export default createTreeTracer;
