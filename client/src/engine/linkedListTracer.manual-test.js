/**
 * Manual test for linkedListTracer.js
 * Run this with: node linkedListTracer.manual-test.js
 */

import { createLinkedListTracer } from './linkedListTracer.js';

console.log('=== Testing Linked List Tracer ===\n');

// Test 1: Singly Linked List - Create and Insert
console.log('Test 1: Singly Linked List - Create and Insert');
const tracer1 = createLinkedListTracer();
const code1 = `
function solve(head, inputs, createList, insertAtHead, insertAtTail) {
  let list = createList([1, 2, 3], 'singly');
  list = insertAtHead(list, 0, 'singly');
  list = insertAtTail(list, 4, 'singly');
  return list;
}
`;

const result1 = tracer1.execute(code1, { listType: 'singly' });
console.log('Success:', result1.success);
console.log('Trace steps:', result1.trace.length);
console.log('Final list:', result1.listSnapshot);
console.log('Sample traces:');
result1.trace.slice(0, 5).forEach(t => console.log(`  ${t.type}`, t.node || t.value || ''));
console.log('');

// Test 2: Doubly Linked List - Insert and Delete
console.log('Test 2: Doubly Linked List - Insert and Delete');
const tracer2 = createLinkedListTracer();
const code2 = `
function solve(head, inputs, createList, insertAtHead, deleteHead, deleteTail) {
  let list = createList([10, 20, 30, 40], 'doubly');
  list = insertAtHead(list, 5, 'doubly');
  list = deleteHead(list, 'doubly');
  list = deleteTail(list, 'doubly');
  return list;
}
`;

const result2 = tracer2.execute(code2, { listType: 'doubly' });
console.log('Success:', result2.success);
console.log('Trace steps:', result2.trace.length);
console.log('Final list:', result2.listSnapshot);
console.log('');

// Test 3: Circular Linked List - Create and Traverse
console.log('Test 3: Circular Linked List - Create and Traverse');
const tracer3 = createLinkedListTracer();
const code3 = `
function solve(head, inputs, createList, traverse) {
  let list = createList([1, 2, 3, 4], 'circular');
  const values = traverse(list, 'circular');
  return { head: list, values };
}
`;

const result3 = tracer3.execute(code3, { listType: 'circular' });
console.log('Success:', result3.success);
console.log('Trace steps:', result3.trace.length);
console.log('Is Circular:', result3.listSnapshot.isCircular);
console.log('Nodes:', result3.listSnapshot.nodes.length);
console.log('Connections:', result3.listSnapshot.connections.length);
console.log('');

// Test 4: Search and Delete by Value
console.log('Test 4: Search and Delete by Value');
const tracer4 = createLinkedListTracer();
const code4 = `
function solve(head, inputs, createList, search, deleteByValue) {
  let list = createList([5, 10, 15, 20, 25], 'singly');
  const found = search(list, 15, 'singly');
  list = deleteByValue(list, 15, 'singly');
  return { head: list, found };
}
`;

const result4 = tracer4.execute(code4, { listType: 'singly' });
console.log('Success:', result4.success);
console.log('Trace steps:', result4.trace.length);
console.log('Found node at position:', result4.result.found?.position);
console.log('Final list nodes:', result4.listSnapshot.nodes.map(n => n.value));
console.log('');

// Test 5: Reverse List
console.log('Test 5: Reverse List');
const tracer5 = createLinkedListTracer();
const code5 = `
function solve(head, inputs, createList, reverse, traverse) {
  let list = createList([1, 2, 3, 4, 5], 'singly');
  const beforeReverse = traverse(list, 'singly');
  list = reverse(list, 'singly');
  const afterReverse = traverse(list, 'singly');
  return { head: list, beforeReverse, afterReverse };
}
`;

const result5 = tracer5.execute(code5, { listType: 'singly' });
console.log('Success:', result5.success);
console.log('Trace steps:', result5.trace.length);
console.log('Before reverse:', result5.result.beforeReverse);
console.log('After reverse:', result5.result.afterReverse);
console.log('');

// Test 6: Insert at Position
console.log('Test 6: Insert at Position');
const tracer6 = createLinkedListTracer();
const code6 = `
function solve(head, inputs, createList, insertAtPosition, traverse) {
  let list = createList([1, 2, 4, 5], 'singly');
  list = insertAtPosition(list, 3, 2, 'singly');
  const values = traverse(list, 'singly');
  return { head: list, values };
}
`;

const result6 = tracer6.execute(code6, { listType: 'singly' });
console.log('Success:', result6.success);
console.log('Trace steps:', result6.trace.length);
console.log('Final list values:', result6.result.values);
console.log('');

// Test 7: Error Handling
console.log('Test 7: Error Handling - Invalid Code');
const tracer7 = createLinkedListTracer();
const code7 = `
function solve(head, inputs, createList) {
  throw new Error('Intentional error');
}
`;

const result7 = tracer7.execute(code7, { listType: 'singly' });
console.log('Success:', result7.success);
console.log('Error:', result7.error);
console.log('');

console.log('=== All Tests Complete ===');
