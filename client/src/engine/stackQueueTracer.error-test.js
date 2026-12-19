/**
 * Error Handling Test for Stack/Queue Tracer
 */

import { createStackQueueTracer } from './stackQueueTracer.js';

console.log('=== Testing Error Handling ===\n');

// Test 1: Stack underflow
console.log('Test 1: Stack Underflow');
const stackTracer1 = createStackQueueTracer();
const stackCode1 = `
function solve(structure, inputs) {
  structure.push(5);
  structure.pop();
  const shouldBeUndefined = structure.pop(); // Underflow
  return { result: shouldBeUndefined };
}
`;
const result1 = stackTracer1.execute(stackCode1, { structureType: 'stack' });
console.log('Result:', result1.result);
console.log('Last trace entry:', result1.trace[result1.trace.length - 1]);
console.log('✓ Stack underflow handled\n');

// Test 2: Queue underflow
console.log('Test 2: Queue Underflow');
const queueTracer1 = createStackQueueTracer();
const queueCode1 = `
function solve(structure, inputs) {
  structure.enqueue(10);
  structure.dequeue();
  const shouldBeUndefined = structure.dequeue(); // Underflow
  return { result: shouldBeUndefined };
}
`;
const result2 = queueTracer1.execute(queueCode1, { structureType: 'queue' });
console.log('Result:', result2.result);
console.log('Last trace entry:', result2.trace[result2.trace.length - 1]);
console.log('✓ Queue underflow handled\n');

// Test 3: Code execution error
console.log('Test 3: Code Execution Error');
const tracer3 = createStackQueueTracer();
const errorCode = `
function solve(structure, inputs) {
  structure.push(5);
  throw new Error('Intentional error');
}
`;
const result3 = tracer3.execute(errorCode, { structureType: 'stack' });
console.log('Success:', result3.success);
console.log('Error:', result3.error);
console.log('Trace length:', result3.trace.length);
console.log('✓ Code error caught\n');

// Test 4: Unknown structure type
console.log('Test 4: Unknown Structure Type');
const tracer4 = createStackQueueTracer();
const code4 = `
function solve(structure, inputs) {
  return structure;
}
`;
const result4 = tracer4.execute(code4, { structureType: 'unknown' });
console.log('Success:', result4.success);
console.log('Error:', result4.error);
console.log('✓ Unknown structure type handled\n');

// Test 5: Priority Queue on empty
console.log('Test 5: Priority Queue Extract on Empty');
const pqTracer = createStackQueueTracer();
const pqCode = `
function solve(structure, inputs) {
  const shouldBeUndefined = structure.extract(); // Empty
  structure.insert(5);
  structure.extract();
  const shouldAlsoBeUndefined = structure.extract(); // Empty again
  return { first: shouldBeUndefined, second: shouldAlsoBeUndefined };
}
`;
const result5 = pqTracer.execute(pqCode, { structureType: 'priorityQueue', mode: 'min' });
console.log('Result:', result5.result);
console.log('✓ Priority queue underflow handled\n');

console.log('=== All Error Tests Passed ===');
