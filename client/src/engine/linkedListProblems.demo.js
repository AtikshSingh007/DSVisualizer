/**
 * Demo script to verify linkedListProblems.js works with linkedListTracer.js
 * Run this with: node linkedListProblems.demo.js
 */

import { createLinkedListTracer } from './linkedListTracer.js';
import linkedListProblems from './linkedListProblems.js';

console.log('=== Linked List Problems Demo ===\n');
console.log(`Total problems: ${linkedListProblems.length}\n`);

// Test each problem
linkedListProblems.forEach((problem, index) => {
  console.log(`\n--- Problem ${index + 1}: ${problem.title} ---`);
  console.log(`ID: ${problem.id}`);
  console.log(`List Type: ${problem.listType}`);
  console.log(`Difficulty: ${problem.difficulty}`);
  console.log(`Category: ${problem.category}`);
  console.log(`Description: ${problem.description.substring(0, 80)}...`);
  
  // Create input object from default values
  const inputs = {};
  problem.inputFields.forEach(field => {
    inputs[field.name] = field.defaultValue;
  });
  inputs.listType = problem.listType;
  
  console.log(`\nInput fields:`, inputs);
  
  // Execute the problem
  const tracer = createLinkedListTracer();
  const result = tracer.execute(problem.code, inputs);
  
  if (result.success) {
    console.log(`✓ Execution successful`);
    console.log(`  Trace steps: ${result.trace.length}`);
    console.log(`  Final list nodes: ${result.listSnapshot.nodes.length}`);
    if (result.listSnapshot.isCircular) {
      console.log(`  Circular: Yes`);
    }
    if (result.result && !result.result.head) {
      // Only stringify if result doesn't contain head node (circular reference issue)
      try {
        console.log(`  Result:`, JSON.stringify(result.result, null, 2).substring(0, 150));
      } catch (e) {
        console.log(`  Result: [Contains circular reference]`);
      }
    }
  } else {
    console.log(`✗ Execution failed`);
    console.log(`  Error: ${result.error}`);
  }
});

console.log('\n\n=== Detailed Test: Reverse Linked List ===\n');

// Find and test reverse problem in detail
const reverseProblem = linkedListProblems.find(p => p.id === 'reverse-linked-list');
if (reverseProblem) {
  const inputs = {
    values: [1, 2, 3, 4, 5],
    listType: 'singly'
  };
  
  const tracer = createLinkedListTracer();
  const result = tracer.execute(reverseProblem.code, inputs);
  
  console.log('Input:', inputs.values);
  console.log('Success:', result.success);
  
  if (result.success && result.result) {
    console.log('Before reverse:', result.result.beforeReverse);
    console.log('After reverse:', result.result.afterReverse);
    console.log('Is reversed:', result.result.isReversed);
  }
  
  console.log('\nTrace operations:');
  result.trace.slice(0, 10).forEach((step, i) => {
    console.log(`  ${i + 1}. ${step.type}`, step.node || step.value || '');
  });
}

console.log('\n\n=== Detailed Test: Detect Cycle (Floyd\'s Algorithm) ===\n');

// Test cycle detection
const cycleProblem = linkedListProblems.find(p => p.id === 'detect-cycle-floyds');
if (cycleProblem) {
  // Test without cycle
  console.log('Test 1: No cycle');
  let inputs = {
    values: [1, 2, 3, 4, 5],
    cyclePosition: -1,
    listType: 'singly'
  };
  
  let tracer = createLinkedListTracer();
  let result = tracer.execute(cycleProblem.code, inputs);
  
  if (result.success && result.result) {
    console.log('  Has cycle:', result.result.hasCycle);
    console.log('  Expected:', result.result.expectedCycle);
    console.log('  Steps to detect:', result.result.stepsToDetect);
  }
  
  // Test with cycle
  console.log('\nTest 2: With cycle at position 2');
  inputs = {
    values: [1, 2, 3, 4, 5],
    cyclePosition: 2,
    listType: 'singly'
  };
  
  tracer = createLinkedListTracer();
  result = tracer.execute(cycleProblem.code, inputs);
  
  if (result.success && result.result) {
    console.log('  Has cycle:', result.result.hasCycle);
    console.log('  Cycle start value:', result.result.cycleStart);
    console.log('  Expected:', result.result.expectedCycle);
    console.log('  Steps to detect:', result.result.stepsToDetect);
  }
}

console.log('\n\n=== Demo Complete ===');
