/**
 * Test advanced linked list operations including doubly linked lists
 */

import { createLinkedListTracer } from './linkedListTracer.js';

console.log('Testing Advanced Linked List Operations...\n');

// Test 1: Doubly Linked List Operations
console.log('Test 1: Doubly Linked List - Insert & Delete');
const tracer1 = createLinkedListTracer();

const code1 = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { initialValues, insertValue, insertPosition, deleteValue } = inputs;
  
  let list = createList(initialValues, 'doubly');
  const initialTraverse = traverse(list, 'doubly');
  
  list = insertAtPosition(list, insertValue, insertPosition, 'doubly');
  const afterInsertion = traverse(list, 'doubly');
  
  list = deleteByValue(list, deleteValue, 'doubly');
  const finalValues = traverse(list, 'doubly');
  
  return {
    head: list,
    initialTraverse,
    afterInsertion,
    finalValues
  };
}`;

const inputs1 = {
  initialValues: [100, 200, 300],
  insertValue: 150,
  insertPosition: 1,
  deleteValue: 200
};

const result1 = tracer1.execute(code1, inputs1);

if (result1.success) {
  console.log('✓ Test 1 passed');
  console.log('  Initial:', result1.result?.initialTraverse);
  console.log('  After insert:', result1.result?.afterInsertion);
  console.log('  Final:', result1.result?.finalValues);
  console.log('  Trace length:', result1.trace.length);
} else {
  console.log('✗ Test 1 failed:', result1.error);
}

// Test 2: Merge Two Sorted Lists
console.log('\nTest 2: Merge Two Sorted Lists');
const tracer2 = createLinkedListTracer();

const code2 = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { list1Values, list2Values } = inputs;
  
  let list1 = createList(list1Values, 'singly');
  let list2 = createList(list2Values, 'singly');
  
  const dummy = new ListNode(0);
  let current = dummy;
  
  let p1 = list1;
  let p2 = list2;
  
  while (p1 !== null && p2 !== null) {
    if (p1.value <= p2.value) {
      current.next = p1;
      p1 = p1.next;
    } else {
      current.next = p2;
      p2 = p2.next;
    }
    current = current.next;
  }
  
  if (p1 !== null) {
    current.next = p1;
  }
  if (p2 !== null) {
    current.next = p2;
  }
  
  const mergedList = dummy.next;
  const mergedValues = traverse(mergedList, 'singly');
  
  return {
    head: mergedList,
    list1Values,
    list2Values,
    mergedValues
  };
}`;

const inputs2 = {
  list1Values: [1, 3, 5, 7],
  list2Values: [2, 4, 6, 8]
};

const result2 = tracer2.execute(code2, inputs2);

if (result2.success) {
  console.log('✓ Test 2 passed');
  console.log('  List 1:', result2.result?.list1Values);
  console.log('  List 2:', result2.result?.list2Values);
  console.log('  Merged:', result2.result?.mergedValues);
  console.log('  Trace length:', result2.trace.length);
} else {
  console.log('✗ Test 2 failed:', result2.error);
}

// Test 3: Reverse Doubly Linked List
console.log('\nTest 3: Reverse Doubly Linked List');
const tracer3 = createLinkedListTracer();

const code3 = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { values } = inputs;
  
  let list = createList(values, 'doubly');
  const beforeReverse = traverse(list, 'doubly');
  
  list = reverse(list, 'doubly');
  const afterReverse = traverse(list, 'doubly');
  
  return {
    head: list,
    beforeReverse,
    afterReverse
  };
}`;

const inputs3 = {
  values: [10, 20, 30, 40, 50]
};

const result3 = tracer3.execute(code3, inputs3);

if (result3.success) {
  console.log('✓ Test 3 passed');
  console.log('  Before reverse:', result3.result?.beforeReverse);
  console.log('  After reverse:', result3.result?.afterReverse);
  console.log('  Trace length:', result3.trace.length);
} else {
  console.log('✗ Test 3 failed:', result3.error);
}

// Test 4: Circular List Operations
console.log('\nTest 4: Circular Linked List Operations');
const tracer4 = createLinkedListTracer();

const code4 = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { values } = inputs;
  
  let list = createList(values, 'circular');
  const initialValues = traverse(list, 'circular');
  
  list = insertAtHead(list, 0, 'circular');
  const afterInsert = traverse(list, 'circular');
  
  return {
    head: list,
    initialValues,
    afterInsert
  };
}`;

const inputs4 = {
  values: [1, 2, 3, 4]
};

const result4 = tracer4.execute(code4, inputs4);

if (result4.success) {
  console.log('✓ Test 4 passed');
  console.log('  Initial:', result4.result?.initialValues);
  console.log('  After insert at head:', result4.result?.afterInsert);
  console.log('  Trace length:', result4.trace.length);
} else {
  console.log('✗ Test 4 failed:', result4.error);
}

console.log('\n✓ All advanced tests completed!');
