import { createLinkedListTracer } from './linkedListTracer.js';

const tracer = createLinkedListTracer();
const code = `
function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse) {
  console.log('Creating list...');
  let list = createList([1, 2, 3, 4], 'singly');
  console.log('List created:', list);
  
  console.log('Reversing list...');
  list = reverse(list, 'singly');
  console.log('List reversed:', list);
  
  console.log('Traversing list...');
  const values = traverse(list, 'singly');
  console.log('Values:', values);
  console.log('Type of values:', typeof values);
  console.log('Is array:', Array.isArray(values));
  
  return { head: list, values: values };
}
`;

const result = tracer.execute(code, { listType: 'singly' });

console.log('\n=== RESULT ===');
console.log('Success:', result.success);
if (result.error) {
  console.log('Error:', result.error);
  console.log('Stack:', result.stack);
}
console.log('Result.result:', result.result);
if (result.result) {
  console.log('Result.result.values type:', typeof result.result.values);
  console.log('Result.result.values:', result.result.values);
}
