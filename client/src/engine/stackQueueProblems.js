/**
 * Stack/Queue Algorithm Problems with Code Templates
 * Contains stack, queue, deque, and priority queue problems
 */

const stackQueueProblems = [
  {
    id: 'stack-operations',
    title: 'Stack Operations',
    structureType: 'stack',
    difficulty: 'easy',
    category: 'operations',
    description: 'Demonstrate basic stack operations: push, pop, peek. Stack follows LIFO (Last In, First Out) principle.',
    approach: 'Create a stack and perform a series of push operations, followed by pop operations. Observe how the last element pushed is the first to be removed.',
    inputFields: [
      { name: 'pushValues', label: 'Values to Push', type: 'array', defaultValue: [10, 20, 30, 40, 50] },
      { name: 'popCount', label: 'Number of Pops', type: 'number', defaultValue: 2 }
    ],
    code: `function solve(inputs, TracedStack, TracedQueue, TracedDeque, TracedPriorityQueue) {
  const { pushValues, popCount } = inputs;
  
  // Create a new stack
  const stack = new TracedStack();
  
  // Push all values onto the stack
  for (const value of pushValues) {
    stack.push(value);
  }
  
  // Peek at the top element
  const topElement = stack.peek();
  
  // Pop specified number of elements
  const poppedValues = [];
  for (let i = 0; i < popCount && !stack.isEmpty(); i++) {
    poppedValues.push(stack.pop());
  }
  
  return {
    finalSize: stack.size(),
    topElement,
    poppedValues,
    remainingStack: stack.toArray()
  };
}`
  },

  {
    id: 'balanced-parentheses',
    title: 'Balanced Parentheses',
    structureType: 'stack',
    difficulty: 'medium',
    category: 'validation',
    description: 'Check if parentheses, brackets, and braces are balanced in an expression using a stack.',
    approach: 'Push opening brackets onto stack. For each closing bracket, check if it matches the top of stack. If stack is empty at the end, expression is balanced.',
    inputFields: [
      { name: 'expression', label: 'Expression', type: 'string', defaultValue: '({[]})' }
    ],
    code: `function solve(inputs, TracedStack, TracedQueue, TracedDeque, TracedPriorityQueue) {
  const { expression } = inputs;
  
  // Create a stack to track opening brackets
  const stack = new TracedStack();
  
  // Mapping of closing to opening brackets
  const brackets = {
    ')': '(',
    '}': '{',
    ']': '['
  };
  
  let isBalanced = true;
  let mismatchPosition = -1;
  
  // Process each character
  for (let i = 0; i < expression.length; i++) {
    const char = expression[i];
    
    // If opening bracket, push to stack
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    }
    // If closing bracket, check if it matches
    else if (char === ')' || char === '}' || char === ']') {
      if (stack.isEmpty()) {
        isBalanced = false;
        mismatchPosition = i;
        break;
      }
      
      const top = stack.pop();
      if (top !== brackets[char]) {
        isBalanced = false;
        mismatchPosition = i;
        break;
      }
    }
  }
  
  // If stack is not empty, there are unmatched opening brackets
  if (!stack.isEmpty()) {
    isBalanced = false;
  }
  
  return {
    expression,
    isBalanced,
    mismatchPosition,
    remainingStack: stack.toArray()
  };
}`
  },

  {
    id: 'queue-operations',
    title: 'Queue Operations',
    structureType: 'queue',
    difficulty: 'easy',
    category: 'operations',
    description: 'Demonstrate basic queue operations: enqueue, dequeue, peek. Queue follows FIFO (First In, First Out) principle.',
    approach: 'Create a queue and perform enqueue operations to add elements, then dequeue operations to remove them. The first element added is the first to be removed.',
    inputFields: [
      { name: 'enqueueValues', label: 'Values to Enqueue', type: 'array', defaultValue: [5, 10, 15, 20, 25] },
      { name: 'dequeueCount', label: 'Number of Dequeues', type: 'number', defaultValue: 2 }
    ],
    code: `function solve(inputs, TracedStack, TracedQueue, TracedDeque, TracedPriorityQueue) {
  const { enqueueValues, dequeueCount } = inputs;
  
  // Create a new queue
  const queue = new TracedQueue();
  
  // Enqueue all values
  for (const value of enqueueValues) {
    queue.enqueue(value);
  }
  
  // Peek at the front element
  const frontElement = queue.peek();
  
  // Dequeue specified number of elements
  const dequeuedValues = [];
  for (let i = 0; i < dequeueCount && !queue.isEmpty(); i++) {
    dequeuedValues.push(queue.dequeue());
  }
  
  return {
    finalSize: queue.size(),
    frontElement,
    dequeuedValues,
    remainingQueue: queue.toArray()
  };
}`
  },

  {
    id: 'palindrome-checker',
    title: 'Palindrome Checker (Deque)',
    structureType: 'deque',
    difficulty: 'medium',
    category: 'validation',
    description: 'Check if a string is a palindrome using a double-ended queue (deque). Compare characters from both ends simultaneously.',
    approach: 'Add all characters to deque. Remove from both front and back, comparing each pair. If all pairs match, the string is a palindrome.',
    inputFields: [
      { name: 'text', label: 'Text to Check', type: 'string', defaultValue: 'racecar' }
    ],
    code: `function solve(inputs, TracedStack, TracedQueue, TracedDeque, TracedPriorityQueue) {
  const { text } = inputs;
  
  // Create a deque and add all characters
  const deque = new TracedDeque();
  
  // Convert to lowercase and remove non-alphanumeric characters
  const cleanText = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  // Add all characters to deque
  for (const char of cleanText) {
    deque.pushBack(char);
  }
  
  let isPalindrome = true;
  const comparisons = [];
  
  // Compare characters from both ends
  while (deque.size() > 1) {
    const front = deque.popFront();
    const back = deque.popBack();
    
    comparisons.push({ front, back, match: front === back });
    
    if (front !== back) {
      isPalindrome = false;
      break;
    }
  }
  
  return {
    text,
    cleanText,
    isPalindrome,
    comparisons,
    remainingDeque: deque.toArray()
  };
}`
  },

  {
    id: 'priority-queue-operations',
    title: 'Priority Queue Operations',
    structureType: 'priorityQueue',
    difficulty: 'medium',
    category: 'operations',
    description: 'Demonstrate priority queue operations using a min-heap. Elements are extracted in priority order (smallest first).',
    approach: 'Insert elements into priority queue. The heap property ensures the minimum element is always at the root. Extract elements to see them come out in sorted order.',
    inputFields: [
      { name: 'values', label: 'Values to Insert', type: 'array', defaultValue: [30, 10, 50, 20, 40] },
      { name: 'extractCount', label: 'Number of Extractions', type: 'number', defaultValue: 3 },
      { name: 'mode', label: 'Heap Mode', type: 'select', options: ['min', 'max'], defaultValue: 'min' }
    ],
    code: `function solve(inputs, TracedStack, TracedQueue, TracedDeque, TracedPriorityQueue) {
  const { values, extractCount, mode } = inputs;
  
  // Create a priority queue (min-heap by default)
  const pq = new TracedPriorityQueue(null, mode);
  
  // Insert all values
  for (const value of values) {
    pq.insert(value);
  }
  
  // Peek at the top element
  const topElement = pq.peek();
  
  // Extract specified number of elements
  const extractedValues = [];
  for (let i = 0; i < extractCount && !pq.isEmpty(); i++) {
    extractedValues.push(pq.extract());
  }
  
  return {
    mode,
    finalSize: pq.size(),
    topElement,
    extractedValues,
    remainingHeap: pq.toArray()
  };
}`
  },

  {
    id: 'custom-code',
    title: 'Custom Code',
    structureType: 'stack',
    difficulty: 'custom',
    category: 'custom',
    description: 'Write your own stack/queue algorithm. You have access to TracedStack, TracedQueue, TracedDeque, and TracedPriorityQueue.',
    approach: 'Use the provided data structures to implement your own algorithm. All operations will be automatically traced and visualized.',
    inputFields: [
      { name: 'customInput', label: 'Custom Input', type: 'string', defaultValue: 'Your custom input here' }
    ],
    code: `function solve(inputs, TracedStack, TracedQueue, TracedDeque, TracedPriorityQueue) {
  const { customInput } = inputs;
  
  // Create your data structures
  const stack = new TracedStack();
  const queue = new TracedQueue();
  
  // Example: Process custom input
  // TODO: Implement your algorithm here
  
  // Push some values to demonstrate
  stack.push(1);
  stack.push(2);
  stack.push(3);
  
  queue.enqueue('a');
  queue.enqueue('b');
  queue.enqueue('c');
  
  // Pop/dequeue some values
  const popped = stack.pop();
  const dequeued = queue.dequeue();
  
  return {
    customInput,
    popped,
    dequeued,
    stackContents: stack.toArray(),
    queueContents: queue.toArray()
  };
}`
  }
];

export default stackQueueProblems;
