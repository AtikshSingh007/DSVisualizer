/**
 * Stack/Queue Tracing Engine
 * 
 * Traces stack, queue, deque, and priority queue operations.
 * Records each operation (push, pop, enqueue, dequeue, etc.) with structure snapshots.
 */

export function createStackQueueTracer() {
  const trace = [];
  let isTracing = true;

  /**
   * TracedStack - LIFO (Last In, First Out) data structure
   */
  class TracedStack {
    constructor() {
      this.items = [];
      
      // Record initialization
      if (isTracing) {
        trace.push({
          type: 'init',
          structureType: 'stack',
          state: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    push(value) {
      if (isTracing) {
        trace.push({
          type: 'push',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.items.push(value);
      
      if (isTracing) {
        trace.push({
          type: 'push_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return this.items.length;
    }

    pop() {
      if (this.isEmpty()) {
        if (isTracing) {
          trace.push({
            type: 'pop',
            value: undefined,
            error: 'Stack underflow',
            state: [...this.items],
            step: trace.length,
            timestamp: Date.now()
          });
        }
        return undefined;
      }
      
      if (isTracing) {
        trace.push({
          type: 'pop',
          value: this.items[this.items.length - 1],
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      const value = this.items.pop();
      
      if (isTracing) {
        trace.push({
          type: 'pop_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    peek() {
      const value = this.isEmpty() ? undefined : this.items[this.items.length - 1];
      
      if (isTracing) {
        trace.push({
          type: 'peek',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    isEmpty() {
      return this.items.length === 0;
    }

    size() {
      return this.items.length;
    }

    clear() {
      if (isTracing) {
        trace.push({
          type: 'clear',
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.items = [];
      
      if (isTracing) {
        trace.push({
          type: 'clear_complete',
          state: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    toArray() {
      return [...this.items];
    }
  }

  /**
   * TracedQueue - FIFO (First In, First Out) data structure
   */
  class TracedQueue {
    constructor() {
      this.items = [];
      
      // Record initialization
      if (isTracing) {
        trace.push({
          type: 'init',
          structureType: 'queue',
          state: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    enqueue(value) {
      if (isTracing) {
        trace.push({
          type: 'enqueue',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.items.push(value);
      
      if (isTracing) {
        trace.push({
          type: 'enqueue_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return this.items.length;
    }

    dequeue() {
      if (this.isEmpty()) {
        if (isTracing) {
          trace.push({
            type: 'dequeue',
            value: undefined,
            error: 'Queue underflow',
            state: [...this.items],
            step: trace.length,
            timestamp: Date.now()
          });
        }
        return undefined;
      }
      
      if (isTracing) {
        trace.push({
          type: 'dequeue',
          value: this.items[0],
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      const value = this.items.shift();
      
      if (isTracing) {
        trace.push({
          type: 'dequeue_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    peek() {
      const value = this.isEmpty() ? undefined : this.items[0];
      
      if (isTracing) {
        trace.push({
          type: 'peek',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    isEmpty() {
      return this.items.length === 0;
    }

    size() {
      return this.items.length;
    }

    clear() {
      if (isTracing) {
        trace.push({
          type: 'clear',
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.items = [];
      
      if (isTracing) {
        trace.push({
          type: 'clear_complete',
          state: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    toArray() {
      return [...this.items];
    }
  }

  /**
   * TracedDeque - Double-ended queue (operations on both ends)
   */
  class TracedDeque {
    constructor() {
      this.items = [];
      
      // Record initialization
      if (isTracing) {
        trace.push({
          type: 'init',
          structureType: 'deque',
          state: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    pushFront(value) {
      if (isTracing) {
        trace.push({
          type: 'pushFront',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.items.unshift(value);
      
      if (isTracing) {
        trace.push({
          type: 'pushFront_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return this.items.length;
    }

    pushBack(value) {
      if (isTracing) {
        trace.push({
          type: 'pushBack',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.items.push(value);
      
      if (isTracing) {
        trace.push({
          type: 'pushBack_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return this.items.length;
    }

    popFront() {
      if (this.isEmpty()) {
        if (isTracing) {
          trace.push({
            type: 'popFront',
            value: undefined,
            error: 'Deque underflow',
            state: [...this.items],
            step: trace.length,
            timestamp: Date.now()
          });
        }
        return undefined;
      }
      
      if (isTracing) {
        trace.push({
          type: 'popFront',
          value: this.items[0],
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      const value = this.items.shift();
      
      if (isTracing) {
        trace.push({
          type: 'popFront_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    popBack() {
      if (this.isEmpty()) {
        if (isTracing) {
          trace.push({
            type: 'popBack',
            value: undefined,
            error: 'Deque underflow',
            state: [...this.items],
            step: trace.length,
            timestamp: Date.now()
          });
        }
        return undefined;
      }
      
      if (isTracing) {
        trace.push({
          type: 'popBack',
          value: this.items[this.items.length - 1],
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      const value = this.items.pop();
      
      if (isTracing) {
        trace.push({
          type: 'popBack_complete',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    peekFront() {
      const value = this.isEmpty() ? undefined : this.items[0];
      
      if (isTracing) {
        trace.push({
          type: 'peekFront',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    peekBack() {
      const value = this.isEmpty() ? undefined : this.items[this.items.length - 1];
      
      if (isTracing) {
        trace.push({
          type: 'peekBack',
          value,
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    isEmpty() {
      return this.items.length === 0;
    }

    size() {
      return this.items.length;
    }

    clear() {
      if (isTracing) {
        trace.push({
          type: 'clear',
          state: [...this.items],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.items = [];
      
      if (isTracing) {
        trace.push({
          type: 'clear_complete',
          state: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    toArray() {
      return [...this.items];
    }
  }

  /**
   * TracedPriorityQueue - Min-heap or Max-heap based priority queue
   */
  class TracedPriorityQueue {
    constructor(compareFn = null, mode = 'min') {
      this.heap = [];
      this.mode = mode; // 'min' or 'max'
      
      // Set default comparator based on mode
      if (compareFn) {
        this.compareFn = compareFn;
      } else {
        // Default: min-heap uses a < b, max-heap uses a > b
        this.compareFn = mode === 'min' 
          ? (a, b) => a < b 
          : (a, b) => a > b;
      }
      
      // Record initialization
      if (isTracing) {
        trace.push({
          type: 'init',
          structureType: 'priorityQueue',
          mode: this.mode,
          state: [],
          heapArray: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    // Helper: get parent index
    getParentIndex(index) {
      return Math.floor((index - 1) / 2);
    }

    // Helper: get left child index
    getLeftChildIndex(index) {
      return 2 * index + 1;
    }

    // Helper: get right child index
    getRightChildIndex(index) {
      return 2 * index + 2;
    }

    // Helper: check if has parent
    hasParent(index) {
      return this.getParentIndex(index) >= 0;
    }

    // Helper: check if has left child
    hasLeftChild(index) {
      return this.getLeftChildIndex(index) < this.heap.length;
    }

    // Helper: check if has right child
    hasRightChild(index) {
      return this.getRightChildIndex(index) < this.heap.length;
    }

    // Helper: get parent value
    parent(index) {
      return this.heap[this.getParentIndex(index)];
    }

    // Helper: get left child value
    leftChild(index) {
      return this.heap[this.getLeftChildIndex(index)];
    }

    // Helper: get right child value
    rightChild(index) {
      return this.heap[this.getRightChildIndex(index)];
    }

    // Helper: swap elements
    swap(index1, index2) {
      if (isTracing) {
        trace.push({
          type: 'swap',
          index1,
          index2,
          value1: this.heap[index1],
          value2: this.heap[index2],
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      [this.heap[index1], this.heap[index2]] = [this.heap[index2], this.heap[index1]];
    }

    // Heapify up (bubble up)
    heapifyUp(index = this.heap.length - 1) {
      if (isTracing) {
        trace.push({
          type: 'heapifyUp_start',
          index,
          value: this.heap[index],
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      let currentIndex = index;
      
      while (this.hasParent(currentIndex) && 
             this.compareFn(this.heap[currentIndex], this.parent(currentIndex))) {
        const parentIndex = this.getParentIndex(currentIndex);
        this.swap(currentIndex, parentIndex);
        currentIndex = parentIndex;
      }
      
      if (isTracing) {
        trace.push({
          type: 'heapifyUp_complete',
          finalIndex: currentIndex,
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    // Heapify down (bubble down)
    heapifyDown(index = 0) {
      if (isTracing) {
        trace.push({
          type: 'heapifyDown_start',
          index,
          value: this.heap[index],
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      let currentIndex = index;
      
      while (this.hasLeftChild(currentIndex)) {
        // Find the smaller/larger child (depending on min/max heap)
        let targetChildIndex = this.getLeftChildIndex(currentIndex);
        
        if (this.hasRightChild(currentIndex) && 
            this.compareFn(this.rightChild(currentIndex), this.leftChild(currentIndex))) {
          targetChildIndex = this.getRightChildIndex(currentIndex);
        }
        
        // Check if we need to swap
        if (this.compareFn(this.heap[currentIndex], this.heap[targetChildIndex])) {
          break;
        }
        
        this.swap(currentIndex, targetChildIndex);
        currentIndex = targetChildIndex;
      }
      
      if (isTracing) {
        trace.push({
          type: 'heapifyDown_complete',
          finalIndex: currentIndex,
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    // Insert element
    insert(value) {
      if (isTracing) {
        trace.push({
          type: 'insert',
          value,
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.heap.push(value);
      this.heapifyUp();
      
      if (isTracing) {
        trace.push({
          type: 'insert_complete',
          value,
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return this.heap.length;
    }

    // Extract min/max (remove root)
    extract() {
      if (this.isEmpty()) {
        if (isTracing) {
          trace.push({
            type: 'extract',
            value: undefined,
            error: 'Priority queue underflow',
            heapArray: [...this.heap],
            step: trace.length,
            timestamp: Date.now()
          });
        }
        return undefined;
      }
      
      const extractedValue = this.heap[0];
      
      if (isTracing) {
        trace.push({
          type: 'extract',
          value: extractedValue,
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      // Replace root with last element
      this.heap[0] = this.heap[this.heap.length - 1];
      this.heap.pop();
      
      // Heapify down from root
      if (this.heap.length > 0) {
        this.heapifyDown(0);
      }
      
      if (isTracing) {
        trace.push({
          type: 'extract_complete',
          value: extractedValue,
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return extractedValue;
    }

    // Peek at root (min/max element)
    peek() {
      const value = this.isEmpty() ? undefined : this.heap[0];
      
      if (isTracing) {
        trace.push({
          type: 'peek',
          value,
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      return value;
    }

    isEmpty() {
      return this.heap.length === 0;
    }

    size() {
      return this.heap.length;
    }

    clear() {
      if (isTracing) {
        trace.push({
          type: 'clear',
          heapArray: [...this.heap],
          step: trace.length,
          timestamp: Date.now()
        });
      }
      
      this.heap = [];
      
      if (isTracing) {
        trace.push({
          type: 'clear_complete',
          heapArray: [],
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    toArray() {
      return [...this.heap];
    }
  }

  /**
   * Execute user code with traced data structures
   */
  function execute(code, inputs) {
    // Reset state
    trace.length = 0;
    isTracing = true;

    try {
      // Create user function with classes
      const userFn = new Function(
        'inputs',
        'TracedStack',
        'TracedQueue',
        'TracedDeque',
        'TracedPriorityQueue',
        `
        ${code}
        return solve(inputs, TracedStack, TracedQueue, TracedDeque, TracedPriorityQueue);
        `
      );

      const result = userFn(
        inputs,
        TracedStack,
        TracedQueue,
        TracedDeque,
        TracedPriorityQueue
      );

      isTracing = false;

      // Try to determine structure type from trace
      let structureType = 'stack';
      if (trace.length > 0) {
        const firstTrace = trace[0];
        if (firstTrace.structureType) {
          structureType = firstTrace.structureType;
        }
      }

      return {
        success: true,
        trace: [...trace],
        structureType,
        result
      };
    } catch (err) {
      isTracing = false;
      return {
        success: false,
        error: err.message,
        stack: err.stack,
        trace: [...trace]
      };
    }
  }

  return {
    execute,
    TracedStack,
    TracedQueue,
    TracedDeque,
    TracedPriorityQueue
  };
}

export default createStackQueueTracer;
