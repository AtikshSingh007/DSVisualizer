/**
 * Quick test for linked list tracer integration
 */

import { createLinkedListTracer } from './linkedListTracer.js';

console.log('Testing Linked List Tracer...\n');

// Test 1: Basic singly linked list operations
console.log('Test 1: Singly Linked List - Insert and Delete');
const tracer1 = createLinkedListTracer();

const code1 = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { initialValues, insertHeadValue, insertTailValue } = inputs;
  
  let list = createList(initialValues, 'singly');
  list = insertAtHead(list, insertHeadValue, 'singly');
  list = insertAtTail(list, insertTailValue, 'singly');
  
  const result = traverse(list, 'singly');
  
  return {
    head: list,
    result
  };
}`;

const inputs1 = {
  initialValues: [10, 20, 30],
  insertHeadValue: 5,
  insertTailValue: 40
};

const result1 = tracer1.execute(code1, inputs1);

if (result1.success) {
  console.log('✓ Test 1 passed');
  console.log('  Trace length:', result1.trace.length);
  console.log('  Final list values:', result1.result?.result);
  console.log('  Has head:', !!result1.head);
} else {
  console.log('✗ Test 1 failed:', result1.error);
}

// Test 2: Reverse linked list
console.log('\nTest 2: Reverse Linked List');
const tracer2 = createLinkedListTracer();

const code2 = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { values } = inputs;
  
  let list = createList(values, 'singly');
  const beforeReverse = traverse(list, 'singly');
  
  list = reverse(list, 'singly');
  const afterReverse = traverse(list, 'singly');
  
  return {
    head: list,
    beforeReverse,
    afterReverse
  };
}`;

const inputs2 = {
  values: [1, 2, 3, 4, 5]
};

const result2 = tracer2.execute(code2, inputs2);

if (result2.success) {
  console.log('✓ Test 2 passed');
  console.log('  Before reverse:', result2.result?.beforeReverse);
  console.log('  After reverse:', result2.result?.afterReverse);
  console.log('  Trace length:', result2.trace.length);
} else {
  console.log('✗ Test 2 failed:', result2.error);
}

// Test 3: Search operation
console.log('\nTest 3: Search in Linked List');
const tracer3 = createLinkedListTracer();

const code3 = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { values, searchValue } = inputs;
  
  let list = createList(values, 'singly');
  const searchResult = search(list, searchValue, 'singly');
  
  return {
    head: list,
    found: !!searchResult,
    position: searchResult?.position
  };
}`;

const inputs3 = {
  values: [10, 20, 30, 40, 50],
  searchValue: 30
};

const result3 = tracer3.execute(code3, inputs3);

if (result3.success) {
  console.log('✓ Test 3 passed');
  console.log('  Found:', result3.result?.found);
  console.log('  Position:', result3.result?.position);
  console.log('  Trace length:', result3.trace.length);
} else {
  console.log('✗ Test 3 failed:', result3.error);
}

console.log('\n✓ All tests completed!');
