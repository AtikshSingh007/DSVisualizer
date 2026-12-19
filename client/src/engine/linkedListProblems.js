/**
 * Linked List Algorithm Problems with Code Templates
 * Contains singly, doubly, and circular linked list problems
 */

const linkedListProblems = [
  {
    id: 'singly-insert-delete',
    title: 'Singly Linked List: Insert & Delete',
    listType: 'singly',
    difficulty: 'easy',
    category: 'operations',
    description: 'Demonstrate basic singly linked list operations: insertAtHead, insertAtTail, deleteHead, deleteTail. A singly linked list has nodes with a next pointer only.',
    approach: 'Create a list from initial values, perform insert operations at both ends, then delete operations. Observe how the list structure changes with each operation.',
    inputFields: [
      { name: 'initialValues', label: 'Initial Values', type: 'array', defaultValue: [10, 20, 30, 40] },
      { name: 'insertHeadValue', label: 'Insert at Head', type: 'number', defaultValue: 5 },
      { name: 'insertTailValue', label: 'Insert at Tail', type: 'number', defaultValue: 50 },
      { name: 'performDeleteHead', label: 'Delete Head', type: 'boolean', defaultValue: true },
      { name: 'performDeleteTail', label: 'Delete Tail', type: 'boolean', defaultValue: true }
    ],
    code: `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { initialValues, insertHeadValue, insertTailValue, performDeleteHead, performDeleteTail } = inputs;
  
  // Create the initial list
  let list = createList(initialValues, 'singly');
  
  // Insert at head
  list = insertAtHead(list, insertHeadValue, 'singly');
  
  // Insert at tail
  list = insertAtTail(list, insertTailValue, 'singly');
  
  // Get values after insertion
  const afterInsertion = traverse(list, 'singly');
  
  // Delete head if requested
  if (performDeleteHead) {
    list = deleteHead(list, 'singly');
  }
  
  // Delete tail if requested
  if (performDeleteTail) {
    list = deleteTail(list, 'singly');
  }
  
  // Get final values
  const finalValues = traverse(list, 'singly');
  
  return {
    head: list,
    afterInsertion,
    finalValues,
    finalSize: finalValues.length
  };
}`
  },

  {
    id: 'reverse-linked-list',
    title: 'Reverse Linked List',
    listType: 'singly',
    difficulty: 'medium',
    category: 'algorithm',
    description: 'Reverse a singly linked list by changing the direction of all next pointers. The last node becomes the head, and the first node becomes the tail.',
    approach: 'Use three pointers (previous, current, next) to traverse the list and reverse each link. Alternatively, use the built-in reverse function and observe the pointer changes.',
    inputFields: [
      { name: 'values', label: 'List Values', type: 'array', defaultValue: [1, 2, 3, 4, 5] }
    ],
    code: `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { values } = inputs;
  
  // Create the initial list
  let list = createList(values, 'singly');
  
  // Get values before reversal
  const beforeReverse = traverse(list, 'singly');
  
  // Reverse the list
  list = reverse(list, 'singly');
  
  // Get values after reversal
  const afterReverse = traverse(list, 'singly');
  
  return {
    head: list,
    beforeReverse,
    afterReverse,
    isReversed: JSON.stringify(beforeReverse) === JSON.stringify([...afterReverse].reverse())
  };
}`
  },

  {
    id: 'detect-cycle-floyds',
    title: 'Detect Cycle (Floyd\'s Algorithm)',
    listType: 'singly',
    difficulty: 'medium',
    category: 'algorithm',
    description: 'Detect if a linked list contains a cycle using Floyd\'s Cycle Detection Algorithm (Tortoise and Hare). A cycle exists when a node\'s next pointer points back to a previous node.',
    approach: 'Use two pointers: slow (moves 1 step) and fast (moves 2 steps). If they meet, a cycle exists. If fast reaches null, no cycle exists.',
    inputFields: [
      { name: 'values', label: 'List Values', type: 'array', defaultValue: [1, 2, 3, 4, 5] },
      { name: 'cyclePosition', label: 'Cycle Position (-1 for no cycle)', type: 'number', defaultValue: -1 }
    ],
    code: `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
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
  const maxSteps = values.length * 2 + 10; // Prevent infinite loop in visualization
  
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
}`
  },

  {
    id: 'doubly-linked-list-operations',
    title: 'Doubly Linked List Operations',
    listType: 'doubly',
    difficulty: 'easy',
    category: 'operations',
    description: 'Demonstrate doubly linked list operations with both next and prev pointers. Each node can traverse forward and backward.',
    approach: 'Create a doubly linked list, perform insertions and deletions, and observe how both next and prev pointers are maintained.',
    inputFields: [
      { name: 'initialValues', label: 'Initial Values', type: 'array', defaultValue: [100, 200, 300] },
      { name: 'insertValue', label: 'Insert Value', type: 'number', defaultValue: 150 },
      { name: 'insertPosition', label: 'Insert Position', type: 'number', defaultValue: 1 },
      { name: 'deleteValue', label: 'Delete Value', type: 'number', defaultValue: 200 }
    ],
    code: `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { initialValues, insertValue, insertPosition, deleteValue } = inputs;
  
  // Create the initial doubly linked list
  let list = createList(initialValues, 'doubly');
  
  // Get initial values
  const initialTraverse = traverse(list, 'doubly');
  
  // Insert at specified position
  list = insertAtPosition(list, insertPosition, insertValue, 'doubly');
  
  // Get values after insertion
  const afterInsertion = traverse(list, 'doubly');
  
  // Delete by value
  list = deleteByValue(list, deleteValue, 'doubly');
  
  // Get final values
  const finalValues = traverse(list, 'doubly');
  
  return {
    head: list,
    initialTraverse,
    afterInsertion,
    finalValues,
    operations: [
      \`Inserted \${insertValue} at position \${insertPosition}\`,
      \`Deleted node with value \${deleteValue}\`
    ]
  };
}`
  },

  {
    id: 'merge-sorted-lists',
    title: 'Merge Two Sorted Lists',
    listType: 'singly',
    difficulty: 'medium',
    category: 'algorithm',
    description: 'Merge two sorted linked lists into one sorted linked list. Compare nodes from both lists and link them in ascending order.',
    approach: 'Use two pointers to traverse both lists. Compare values and attach the smaller node to the result list. Continue until both lists are exhausted.',
    inputFields: [
      { name: 'list1Values', label: 'List 1 Values (sorted)', type: 'array', defaultValue: [1, 3, 5, 7] },
      { name: 'list2Values', label: 'List 2 Values (sorted)', type: 'array', defaultValue: [2, 4, 6, 8] }
    ],
    code: `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { list1Values, list2Values } = inputs;
  
  // Create both sorted lists
  let list1 = createList(list1Values, 'singly');
  let list2 = createList(list2Values, 'singly');
  
  // Create dummy head for merged list
  const dummy = new ListNode(0);
  let current = dummy;
  
  // Pointers for both lists
  let p1 = list1;
  let p2 = list2;
  
  // Merge the lists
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
  
  // Attach remaining nodes
  if (p1 !== null) {
    current.next = p1;
  }
  if (p2 !== null) {
    current.next = p2;
  }
  
  // Get merged list (skip dummy head)
  const mergedList = dummy.next;
  
  // Get values of merged list
  const mergedValues = traverse(mergedList, 'singly');
  
  return {
    head: mergedList,
    list1Values,
    list2Values,
    mergedValues,
    totalNodes: list1Values.length + list2Values.length
  };
}`
  },

  {
    id: 'custom-linked-list',
    title: 'Custom Linked List Problem',
    listType: 'singly',
    difficulty: 'custom',
    category: 'custom',
    description: 'Write your own linked list algorithm. Use the provided API functions to create, manipulate, and analyze linked lists.',
    approach: 'Available functions: createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse. Create ListNode objects with new ListNode(value) or DoublyListNode with new DoublyListNode(value).',
    inputFields: [
      { name: 'values', label: 'Input Values', type: 'array', defaultValue: [1, 2, 3, 4, 5] }
    ],
    code: `function solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode) {
  const { values } = inputs;
  
  // Create your list (change 'singly' to 'doubly' or 'circular' as needed)
  let list = createList(values, 'singly');
  
  // Write your algorithm here
  // Example: Insert a new value at head
  list = insertAtHead(list, 0, 'singly');
  
  // Example: Traverse to get all values
  const result = traverse(list, 'singly');
  
  // Return your result
  return {
    head: list,
    result
  };
}`
  }
];

export default linkedListProblems;
