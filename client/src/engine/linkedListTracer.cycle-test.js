/**
 * Test the detect cycle problem from linkedListProblems.js
 */

import { createLinkedListTracer } from './linkedListTracer.js';

console.log('Testing Floyd\'s Cycle Detection...\n');

// Test cycle detection problem
const tracer = createLinkedListTracer();

const code = `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { values, cyclePosition } = inputs;
  
  // Create the initial list
  let list = createList(values, 'singly');
  
  // Create a cycle if cyclePosition is valid
  if (cyclePosition >= 0 && cyclePosition < values.length) {
    // Find the node at cyclePosition
    let targetNode = list;
    for (let i = 0; i < cyclePosition; i++) {
      if (targetNode) targetNode = targetNode.next;
    }
    
    // Find the tail and create cycle
    let tail = list;
    while (tail && tail.next) {
      tail = tail.next;
    }
    if (tail && targetNode) {
      tail.next = targetNode; // Create cycle
    }
  }
  
  // Floyd's Cycle Detection Algorithm
  let slow = list;
  let fast = list;
  let hasCycle = false;
  let steps = 0;
  const maxSteps = values.length * 2 + 10;
  
  while (fast && fast.next && steps < maxSteps) {
    slow = slow.next;
    fast = fast.next.next;
    steps++;
    
    if (slow === fast) {
      hasCycle = true;
      break;
    }
  }
  
  // Find cycle start if cycle exists
  let cycleStart = null;
  if (hasCycle) {
    slow = list;
    while (slow !== fast) {
      slow = slow.next;
      fast = fast.next;
    }
    cycleStart = slow ? slow.value : null;
  }
  
  return {
    head: list,
    hasCycle,
    cycleStart,
    stepsToDetect: steps,
    expectedCycle: cyclePosition >= 0
  };
}`;

// Test 1: No cycle
console.log('Test 1: List without cycle');
const inputs1 = {
  values: [1, 2, 3, 4, 5],
  cyclePosition: -1
};

const result1 = tracer.execute(code, inputs1);

if (result1.success) {
  console.log('✓ Test 1 passed');
  console.log('  Has cycle:', result1.result?.hasCycle);
  console.log('  Expected cycle:', result1.result?.expectedCycle);
  console.log('  Steps to detect:', result1.result?.stepsToDetect);
  console.log('  Trace length:', result1.trace.length);
} else {
  console.log('✗ Test 1 failed:', result1.error);
}

// Test 2: Cycle at position 2
console.log('\nTest 2: List with cycle at position 2');
const tracer2 = createLinkedListTracer();
const inputs2 = {
  values: [1, 2, 3, 4, 5],
  cyclePosition: 2
};

const result2 = tracer2.execute(code, inputs2);

if (result2.success) {
  console.log('✓ Test 2 passed');
  console.log('  Has cycle:', result2.result?.hasCycle);
  console.log('  Cycle start value:', result2.result?.cycleStart);
  console.log('  Expected start:', inputs2.values[inputs2.cyclePosition]);
  console.log('  Steps to detect:', result2.result?.stepsToDetect);
  console.log('  Trace length:', result2.trace.length);
} else {
  console.log('✗ Test 2 failed:', result2.error);
}

// Test 3: Cycle at position 0 (cycle to head)
console.log('\nTest 3: List with cycle to head (position 0)');
const tracer3 = createLinkedListTracer();
const inputs3 = {
  values: [10, 20, 30],
  cyclePosition: 0
};

const result3 = tracer3.execute(code, inputs3);

if (result3.success) {
  console.log('✓ Test 3 passed');
  console.log('  Has cycle:', result3.result?.hasCycle);
  console.log('  Cycle start value:', result3.result?.cycleStart);
  console.log('  Expected start:', inputs3.values[inputs3.cyclePosition]);
  console.log('  Steps to detect:', result3.result?.stepsToDetect);
} else {
  console.log('✗ Test 3 failed:', result3.error);
}

console.log('\n✓ Cycle detection tests completed!');
