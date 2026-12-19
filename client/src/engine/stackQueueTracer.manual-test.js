/**
 * Manual Test for Stack/Queue Tracer
 * 
 * Run this file with: node stackQueueTracer.manual-test.js
 */

import { createStackQueueTracer } from './stackQueueTracer.js';

console.log('=== Testing Stack ===');

const stackTracer = createStackQueueTracer();

const stackCode = `
function solve(structure, inputs) {
  structure.push(5);
  structure.push(10);
  structure.push(15);
  const val1 = structure.peek();
  const val2 = structure.pop();
  structure.push(20);
  const val3 = structure.pop();
  
  return { val1, val2, val3, final: structure.toArray() };
}
`;

const stackResult = stackTracer.execute(stackCode, { structureType: 'stack' });
console.log('Stack Result:', JSON.stringify(stackResult, null, 2));

console.log('\n=== Testing Queue ===');

const queueTracer = createStackQueueTracer();

const queueCode = `
function solve(structure, inputs) {
  structure.enqueue(5);
  structure.enqueue(10);
  structure.enqueue(15);
  const val1 = structure.peek();
  const val2 = structure.dequeue();
  structure.enqueue(20);
  const val3 = structure.dequeue();
  
  return { val1, val2, val3, final: structure.toArray() };
}
`;

const queueResult = queueTracer.execute(queueCode, { structureType: 'queue' });
console.log('Queue Result:', JSON.stringify(queueResult, null, 2));

console.log('\n=== Testing Deque ===');

const dequeTracer = createStackQueueTracer();

const dequeCode = `
function solve(structure, inputs) {
  structure.pushBack(5);
  structure.pushFront(3);
  structure.pushBack(10);
  structure.pushFront(1);
  const val1 = structure.popFront();
  const val2 = structure.popBack();
  
  return { val1, val2, final: structure.toArray() };
}
`;

const dequeResult = dequeTracer.execute(dequeCode, { structureType: 'deque' });
console.log('Deque Result:', JSON.stringify(dequeResult, null, 2));

console.log('\n=== Testing Priority Queue (Min-Heap) ===');

const pqTracer = createStackQueueTracer();

const pqCode = `
function solve(structure, inputs) {
  structure.insert(15);
  structure.insert(5);
  structure.insert(20);
  structure.insert(3);
  structure.insert(10);
  
  const min1 = structure.extract();
  const min2 = structure.extract();
  
  return { min1, min2, remaining: structure.toArray() };
}
`;

const pqResult = pqTracer.execute(pqCode, { structureType: 'priorityQueue', mode: 'min' });
console.log('Priority Queue Result:', JSON.stringify(pqResult, null, 2));

console.log('\n=== Testing Priority Queue (Max-Heap) ===');

const maxPqTracer = createStackQueueTracer();

const maxPqCode = `
function solve(structure, inputs) {
  structure.insert(15);
  structure.insert(5);
  structure.insert(20);
  structure.insert(3);
  structure.insert(10);
  
  const max1 = structure.extract();
  const max2 = structure.extract();
  
  return { max1, max2, remaining: structure.toArray() };
}
`;

const maxPqResult = maxPqTracer.execute(maxPqCode, { structureType: 'priorityQueue', mode: 'max' });
console.log('Max Priority Queue Result:', JSON.stringify(maxPqResult, null, 2));

console.log('\n=== All Tests Complete ===');
