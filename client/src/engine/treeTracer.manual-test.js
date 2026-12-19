/**
 * Manual test for treeTracer.js
 * Run this with: node treeTracer.manual-test.js
 */

import { createTreeTracer } from './treeTracer.js';

console.log('=== Testing Tree Tracer ===\n');

// Test 1: BST Insertion
console.log('Test 1: BST Insertion');
const tracer1 = createTreeTracer();
const code1 = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    let root = null;
    root = insertNode(root, 10, 'BST');
    root = insertNode(root, 5, 'BST');
    root = insertNode(root, 15, 'BST');
    root = insertNode(root, 3, 'BST');
    root = insertNode(root, 7, 'BST');
    return root;
  }
`;
const result1 = tracer1.execute(code1, { treeType: 'BST' });
console.log('Success:', result1.success);
console.log('Tree Root Value:', result1.root?.value);
console.log('Tree Structure:', JSON.stringify(result1.root, null, 2));
console.log('Trace Length:', result1.trace.length);
console.log('');

// Test 2: Inorder Traversal
console.log('Test 2: Inorder Traversal');
const tracer2 = createTreeTracer();
const code2 = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    let root = null;
    root = insertNode(root, 10, 'BST');
    root = insertNode(root, 5, 'BST');
    root = insertNode(root, 15, 'BST');
    root = insertNode(root, 3, 'BST');
    root = insertNode(root, 7, 'BST');
    
    const result = traverse(root, 'inorder');
    return { root, traversal: result };
  }
`;
const result2 = tracer2.execute(code2, { treeType: 'BST' });
console.log('Success:', result2.success);
console.log('Traversal Result:', result2.result?.traversal);
console.log('Expected: [3, 5, 7, 10, 15]');
console.log('');

// Test 3: Search Node
console.log('Test 3: Search Node');
const tracer3 = createTreeTracer();
const code3 = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    let root = null;
    root = insertNode(root, 10, 'BST');
    root = insertNode(root, 5, 'BST');
    root = insertNode(root, 15, 'BST');
    
    const found = searchNode(root, 5);
    return { root, found: found !== null, foundValue: found?.value };
  }
`;
const result3 = tracer3.execute(code3, { treeType: 'BST' });
console.log('Success:', result3.success);
console.log('Found:', result3.result?.found);
console.log('Found Value:', result3.result?.foundValue);
console.log('');

// Test 4: Delete Node
console.log('Test 4: Delete Node');
const tracer4 = createTreeTracer();
const code4 = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    let root = null;
    root = insertNode(root, 10, 'BST');
    root = insertNode(root, 5, 'BST');
    root = insertNode(root, 15, 'BST');
    
    root = deleteNode(root, 5, 'BST');
    
    const result = traverse(root, 'inorder');
    return { root, traversal: result };
  }
`;
const result4 = tracer4.execute(code4, { treeType: 'BST' });
console.log('Success:', result4.success);
console.log('Traversal After Delete:', result4.result?.traversal);
console.log('Expected: [10, 15]');
console.log('');

// Test 5: AVL Tree with Rotation
console.log('Test 5: AVL Tree Right Rotation (Left-Left Case)');
const tracer5 = createTreeTracer();
const code5 = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    let root = null;
    root = insertNode(root, 30, 'AVL');
    root = insertNode(root, 20, 'AVL');
    root = insertNode(root, 10, 'AVL'); // Should trigger right rotation
    
    return root;
  }
`;
const result5 = tracer5.execute(code5, { treeType: 'AVL' });
console.log('Success:', result5.success);
console.log('Root Value (should be 20 after rotation):', result5.root?.value);
console.log('Left Child:', result5.root?.left?.value);
console.log('Right Child:', result5.root?.right?.value);
const rotations5 = result5.trace.filter(t => t.type === 'rotate');
console.log('Number of Rotations:', rotations5.length);
console.log('');

// Test 6: AVL Tree Left Rotation
console.log('Test 6: AVL Tree Left Rotation (Right-Right Case)');
const tracer6 = createTreeTracer();
const code6 = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    let root = null;
    root = insertNode(root, 10, 'AVL');
    root = insertNode(root, 20, 'AVL');
    root = insertNode(root, 30, 'AVL'); // Should trigger left rotation
    
    return root;
  }
`;
const result6 = tracer6.execute(code6, { treeType: 'AVL' });
console.log('Success:', result6.success);
console.log('Root Value (should be 20 after rotation):', result6.root?.value);
console.log('Left Child:', result6.root?.left?.value);
console.log('Right Child:', result6.root?.right?.value);
const rotations6 = result6.trace.filter(t => t.type === 'rotate');
console.log('Number of Rotations:', rotations6.length);
console.log('');

// Test 7: Error Handling
console.log('Test 7: Error Handling');
const tracer7 = createTreeTracer();
const code7 = `
  function solve(TreeNode, insertNode, deleteNode, traverse, searchNode, rotate, visitNode, inputs) {
    throw new Error('Test error');
  }
`;
const result7 = tracer7.execute(code7, { treeType: 'BST' });
console.log('Success:', result7.success);
console.log('Error Message:', result7.error);
console.log('');

console.log('=== All Tests Complete ===');
