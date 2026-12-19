# Tree Tracer Engine

The tree tracer engine provides comprehensive tracing for binary tree operations including BST, AVL, and Red-Black trees.

## Features

### Tree Types Supported
- **BST (Binary Search Tree)**: Basic binary search tree operations
- **AVL Tree**: Self-balancing tree with automatic rotations
- **RB (Red-Black Tree)**: Node color property support (rotation logic to be implemented)

### Operations

#### 1. Insert Node
```javascript
root = insertNode(root, value, 'BST');
root = insertNode(root, value, 'AVL'); // Automatic balancing
```

#### 2. Delete Node
```javascript
root = deleteNode(root, value, 'BST');
root = deleteNode(root, value, 'AVL'); // Automatic rebalancing
```

#### 3. Search Node
```javascript
const found = searchNode(root, value);
```

#### 4. Traversals
```javascript
const inorder = traverse(root, 'inorder');     // Left-Root-Right
const preorder = traverse(root, 'preorder');   // Root-Left-Right
const postorder = traverse(root, 'postorder'); // Left-Right-Root
const levelorder = traverse(root, 'levelorder'); // BFS
```

#### 5. Manual Rotation
```javascript
const newRoot = rotate(node, 'left');
const newRoot = rotate(node, 'right');
```

#### 6. Visit Node (for custom algorithms)
```javascript
visitNode(node, { customMetadata: 'value' });
```

## Usage Example

```javascript
import { createTreeTracer } from './treeTracer.js';

const tracer = createTreeTracer();

const code = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    let root = null;
    
    // Build BST
    root = insertNode(root, 10, 'BST');
    root = insertNode(root, 5, 'BST');
    root = insertNode(root, 15, 'BST');
    root = insertNode(root, 3, 'BST');
    root = insertNode(root, 7, 'BST');
    
    // Traverse
    const inorder = traverse(root, 'inorder');
    
    // Search
    const found = searchNode(root, 7);
    
    // Delete
    root = deleteNode(root, 5, 'BST');
    
    return { root, inorder, found: found !== null };
  }
`;

const result = tracer.execute(code, { treeType: 'BST' });

if (result.success) {
  console.log('Root:', result.root);
  console.log('Trace:', result.trace);
  console.log('Result:', result.result);
} else {
  console.error('Error:', result.error);
}
```

## Trace Structure

The trace array contains detailed operation records:

### Insert Operation
```javascript
{
  type: 'insert_start',
  value: 10,
  treeType: 'BST',
  treeSnapshot: { ... },
  step: 0,
  timestamp: 1234567890
}
```

### Visit Operation
```javascript
{
  type: 'visit',
  node: { id: 0, value: 10, height: 1, color: null },
  traversalType: 'inorder',
  step: 1,
  timestamp: 1234567891
}
```

### Rotation Operation
```javascript
{
  type: 'rotate',
  direction: 'right',
  pivot: { id: 2, value: 30 },
  newRoot: { id: 1, value: 20 },
  treeSnapshot: { ... },
  step: 2,
  timestamp: 1234567892
}
```

### Compare Operation
```javascript
{
  type: 'compare',
  node: { id: 0, value: 10 },
  insertValue: 5,
  step: 3,
  timestamp: 1234567893
}
```

## AVL Tree Balancing

The tracer automatically handles AVL tree balancing:

### Left-Left Case → Right Rotation
```
     30            20
    /             /  \
   20     =>    10    30
  /
10
```

### Right-Right Case → Left Rotation
```
10              20
  \            /  \
   20    =>  10    30
    \
     30
```

### Left-Right Case → Left-Right Rotation
```
   30           30           20
  /            /            /  \
10     =>    20     =>    10    30
  \         /
   20     10
```

### Right-Left Case → Right-Left Rotation
```
10          10            20
  \           \          /  \
   30    =>    20  =>  10    30
  /             \
20               30
```

## TreeNode Structure

```javascript
class TreeNode {
  id: number;          // Unique identifier
  value: any;          // Node value
  left: TreeNode;      // Left child
  right: TreeNode;     // Right child
  height: number;      // Height (for AVL)
  color: string;       // 'RED' or 'BLACK' (for RB tree)
  parent: TreeNode;    // Parent reference (for RB tree)
}
```

## Return Value

The `execute` function returns:

### Success Case
```javascript
{
  success: true,
  trace: [...],           // Array of trace operations
  root: { ... },          // Serialized tree structure
  treeType: 'BST',        // Tree type used
  result: { ... }         // User function return value
}
```

### Error Case
```javascript
{
  success: false,
  error: 'Error message',
  stack: '...',
  trace: [...],           // Partial trace until error
  root: { ... },          // Tree state at error
  treeType: 'BST'
}
```

## Implementation Notes

1. **Node IDs**: Each node gets a unique ID for tracking across operations
2. **Height Updates**: AVL tree heights are automatically maintained
3. **Snapshots**: Tree snapshots are taken at each major operation
4. **Error Handling**: All errors are caught and returned with partial trace
5. **Cloning**: TreeNode includes clone() method for snapshots

## Testing

Run manual tests:
```bash
node src/engine/treeTracer.manual-test.js
```

## Integration

The tracer integrates with the visualization layer:
- Trace provides step-by-step operations
- Tree snapshots show structure at each step
- Node IDs enable consistent tracking across operations
- Metadata supports custom visualization needs
