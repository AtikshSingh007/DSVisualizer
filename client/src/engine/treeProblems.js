/**
 * Tree Algorithm Problems with Code Templates
 * Contains BST, AVL, and tree traversal problems
 */

const treeProblems = [
  {
    id: 'bst-search',
    title: 'BST Search',
    type: 'bst',
    difficulty: 'easy',
    category: 'operations',
    description: 'Search for a value in a Binary Search Tree. Returns true if found, false otherwise.',
    approach: 'Compare target with current node. Go left if smaller, right if larger. Continue until found or null.',
    inputFields: [
      { name: 'values', label: 'Initial Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80] },
      { name: 'target', label: 'Search Target', type: 'number', defaultValue: 40 }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values, target } = inputs;
  
  // Build initial BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Search for target
  const found = searchNode(root, target);
  
  return { root, found, target };
}`
  },
  {
    id: 'bst-insert',
    title: 'BST Insert',
    type: 'bst',
    difficulty: 'easy',
    category: 'operations',
    description: 'Insert a new value into a Binary Search Tree while maintaining BST properties.',
    approach: 'Start at root. If value is smaller, go left; if larger, go right. Insert at the first null position.',
    inputFields: [
      { name: 'values', label: 'Initial Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80] },
      { name: 'newValue', label: 'Value to Insert', type: 'number', defaultValue: 45 }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values, newValue } = inputs;
  
  // Build initial BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Insert new value
  root = insertNode(root, newValue, 'bst');
  
  return { root };
}`
  },
  {
    id: 'bst-delete',
    title: 'BST Delete',
    type: 'bst',
    difficulty: 'medium',
    category: 'operations',
    description: 'Delete a node from a Binary Search Tree while maintaining BST properties.',
    approach: 'Find node to delete. If it has two children, replace with inorder successor/predecessor. Otherwise, replace with the non-null child or null.',
    inputFields: [
      { name: 'values', label: 'Initial Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45] },
      { name: 'deleteValue', label: 'Value to Delete', type: 'number', defaultValue: 30 }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values, deleteValue } = inputs;
  
  // Build initial BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Delete the specified value
  root = deleteNode(root, deleteValue, 'bst');
  
  return { root };
}`
  },
  {
    id: 'tree-traversals',
    title: 'Tree Traversals (Inorder, Preorder, Postorder)',
    type: 'bst',
    difficulty: 'easy',
    category: 'traversal',
    description: 'Perform different tree traversals: Inorder (left-root-right), Preorder (root-left-right), Postorder (left-right-root).',
    approach: 'Inorder: visit left subtree, then root, then right subtree. Preorder: root first. Postorder: root last.',
    inputFields: [
      { name: 'values', label: 'Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80] },
      { name: 'traversalType', label: 'Traversal Type', type: 'select', options: ['inorder', 'preorder', 'postorder'], defaultValue: 'inorder' }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values, traversalType } = inputs;
  
  // Build BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Perform traversal
  const result = traverse(root, traversalType);
  
  return { root, traversal: result, type: traversalType };
}`
  },
  {
    id: 'bst-min-max',
    title: 'BST Find Min/Max',
    type: 'bst',
    difficulty: 'easy',
    category: 'operations',
    description: 'Find the minimum and maximum values in a Binary Search Tree.',
    approach: 'Min: Keep going left until null. Max: Keep going right until null.',
    inputFields: [
      { name: 'values', label: 'Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80, 10, 90] }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values } = inputs;
  
  // Build BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Find min (leftmost node)
  let minNode = root;
  while (minNode && minNode.left) {
    minNode = minNode.left;
  }
  const min = minNode ? minNode.value : null;
  
  // Find max (rightmost node)
  let maxNode = root;
  while (maxNode && maxNode.right) {
    maxNode = maxNode.right;
  }
  const max = maxNode ? maxNode.value : null;
  
  return { root, min, max };
}`
  },
  {
    id: 'avl-insert',
    title: 'AVL Tree Insert with Balancing',
    type: 'avl',
    difficulty: 'hard',
    category: 'operations',
    description: 'Insert values into an AVL tree with automatic balancing through rotations (LL, RR, LR, RL).',
    approach: 'Insert like BST, then update heights. Check balance factor. If |BF| > 1, perform appropriate rotation: LL (right rotate), RR (left rotate), LR (left-right rotate), RL (right-left rotate).',
    inputFields: [
      { name: 'values', label: 'Values to Insert', type: 'array', defaultValue: [10, 20, 30, 40, 50, 25] }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values } = inputs;
  
  // Insert values one by one into AVL tree
  // The insertNode function with type 'avl' handles balancing automatically
  for (const val of values) {
    root = insertNode(root, val, 'avl');
  }
  
  return { root };
}`
  },
  {
    id: 'avl-rotations',
    title: 'AVL Rotations Demo',
    type: 'avl',
    difficulty: 'hard',
    category: 'operations',
    description: 'Demonstrate different AVL tree rotation cases: Left-Left (LL), Right-Right (RR), Left-Right (LR), Right-Left (RL).',
    approach: 'Create imbalanced trees that trigger each rotation type. LL case: insert 30,20,10. RR case: insert 10,20,30. LR case: insert 30,10,20. RL case: insert 10,30,20.',
    inputFields: [
      { name: 'rotationType', label: 'Rotation Type', type: 'select', options: ['LL', 'RR', 'LR', 'RL'], defaultValue: 'RR' }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { rotationType } = inputs;
  
  let values = [];
  
  switch(rotationType) {
    case 'LL': // Left-Left case (right rotation needed)
      values = [30, 20, 10];
      break;
    case 'RR': // Right-Right case (left rotation needed)
      values = [10, 20, 30];
      break;
    case 'LR': // Left-Right case (left-right rotation needed)
      values = [30, 10, 20];
      break;
    case 'RL': // Right-Left case (right-left rotation needed)
      values = [10, 30, 20];
      break;
  }
  
  // Insert values to trigger specific rotation
  for (const val of values) {
    root = insertNode(root, val, 'avl');
  }
  
  return { root, rotationType };
}`
  },
  {
    id: 'bst-validate',
    title: 'Validate BST',
    type: 'bst',
    difficulty: 'medium',
    category: 'validation',
    description: 'Check if a binary tree is a valid Binary Search Tree (all left descendants < node < all right descendants).',
    approach: 'Use recursive validation with min/max bounds. For each node, ensure value is within bounds and recursively check subtrees with updated bounds.',
    inputFields: [
      { name: 'values', label: 'Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80] }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values } = inputs;
  
  // Build BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Validate BST
  function validateBST(node, min = -Infinity, max = Infinity) {
    if (!node) return true;
    
    if (node.value <= min || node.value >= max) {
      return false;
    }
    
    return validateBST(node.left, min, node.value) && 
           validateBST(node.right, node.value, max);
  }
  
  const isValid = validateBST(root);
  
  return { root, isValid };
}`
  },
  {
    id: 'tree-height',
    title: 'Tree Height and Depth',
    type: 'bst',
    difficulty: 'easy',
    category: 'properties',
    description: 'Calculate the height of the tree (longest path from root to leaf) and depth of a specific node.',
    approach: 'Height: recursively find max(height(left), height(right)) + 1. Depth: count edges from root to target node.',
    inputFields: [
      { name: 'values', label: 'Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80, 10, 25] },
      { name: 'targetNode', label: 'Node for Depth Calculation', type: 'number', defaultValue: 25 }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values, targetNode } = inputs;
  
  // Build BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Calculate height
  function getHeight(node) {
    if (!node) return -1; // Height of empty tree is -1
    return Math.max(getHeight(node.left), getHeight(node.right)) + 1;
  }
  
  // Calculate depth of target node
  function getDepth(node, target, depth = 0) {
    if (!node) return -1;
    if (node.value === target) return depth;
    
    if (target < node.value) {
      return getDepth(node.left, target, depth + 1);
    } else {
      return getDepth(node.right, target, depth + 1);
    }
  }
  
  const height = getHeight(root);
  const depth = getDepth(root, targetNode);
  
  return { root, height, targetNode, depth };
}`
  },
  {
    id: 'tree-level-order',
    title: 'Level Order Traversal (BFS)',
    type: 'bst',
    difficulty: 'medium',
    category: 'traversal',
    description: 'Traverse the tree level by level (breadth-first), visiting all nodes at depth d before nodes at depth d+1.',
    approach: 'Use a queue. Start with root. For each node, process it and add its children to the queue.',
    inputFields: [
      { name: 'values', label: 'Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45] }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values } = inputs;
  
  // Build BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Level order traversal
  const result = [];
  if (!root) return { root, levelOrder: result };
  
  const queue = [root];
  while (queue.length > 0) {
    const levelSize = queue.length;
    const level = [];
    
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      level.push(node.value);
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    
    result.push(level);
  }
  
  return { root, levelOrder: result };
}`
  },
  {
    id: 'bst-kth-smallest',
    title: 'Find Kth Smallest Element',
    type: 'bst',
    difficulty: 'medium',
    category: 'operations',
    description: 'Find the kth smallest element in a BST (1-indexed). The smallest element is at k=1.',
    approach: 'Perform inorder traversal (which visits nodes in sorted order) and return the kth element.',
    inputFields: [
      { name: 'values', label: 'Tree Values', type: 'array', defaultValue: [50, 30, 70, 20, 40, 60, 80, 10, 25, 35] },
      { name: 'k', label: 'K (1-indexed)', type: 'number', defaultValue: 5 }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { values, k } = inputs;
  
  // Build BST
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Find kth smallest using inorder traversal
  let count = 0;
  let result = null;
  
  function inorder(node) {
    if (!node || result !== null) return;
    
    inorder(node.left);
    
    count++;
    if (count === k) {
      result = node.value;
      return;
    }
    
    inorder(node.right);
  }
  
  inorder(root);
  
  return { root, k, kthSmallest: result };
}`
  },
  {
    id: 'custom',
    title: 'Custom Tree Code',
    type: 'custom',
    difficulty: 'custom',
    category: 'custom',
    description: 'Write your own custom tree algorithm using the provided API functions.',
    approach: 'Use the available functions: insertNode, deleteNode, searchNode, traverse, and rotate to implement your algorithm.',
    inputFields: [
      { name: 'customInput', label: 'Custom Input (optional)', type: 'string', defaultValue: '' }
    ],
    code: `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  const { customInput } = inputs;
  
  // Your custom tree algorithm here
  // Available functions:
  // - insertNode(root, value, type): Insert a node. Type can be 'bst' or 'avl'
  // - deleteNode(root, value, type): Delete a node. Type can be 'bst' or 'avl'
  // - searchNode(root, value): Search for a value, returns boolean
  // - traverse(root, order): Traverse tree. Order: 'inorder', 'preorder', 'postorder'
  // - rotate(node, direction): Perform rotation. Direction: 'left' or 'right'
  
  // Example: Build a simple BST
  const values = [50, 30, 70, 20, 40, 60, 80];
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Add your custom logic here
  
  return { root };
}`
  }
];

export default treeProblems;
