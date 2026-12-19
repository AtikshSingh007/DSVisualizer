/**
 * Linked List Tracing Engine
 * 
 * Traces linked list operations (singly, doubly, circular) and records
 * insertions, deletions, traversals, and pointer changes for visualization.
 */

let nodeIdCounter = 0;

// ListNode class for singly linked list
class ListNode {
  constructor(value) {
    this.id = `node-${nodeIdCounter++}`;
    this.value = value;
    this.next = null;
  }

  // Clone node for snapshots (non-circular)
  clone() {
    const cloned = new ListNode(this.value);
    cloned.id = this.id;
    if (this.next) {
      cloned.next = this.next.clone();
    }
    return cloned;
  }
}

// DoublyListNode class for doubly linked list
class DoublyListNode {
  constructor(value) {
    this.id = `node-${nodeIdCounter++}`;
    this.value = value;
    this.next = null;
    this.prev = null;
  }

  // Clone node for snapshots (non-circular)
  clone() {
    const cloned = new DoublyListNode(this.value);
    cloned.id = this.id;
    // Note: We only clone forward to avoid infinite recursion
    if (this.next) {
      cloned.next = this.next.clone();
      cloned.next.prev = cloned;
    }
    return cloned;
  }
}

export function createLinkedListTracer() {
  const trace = [];
  let isTracing = true;
  let listType = 'singly'; // 'singly', 'doubly', 'circular'
  let currentHead = null;

  // Reset node ID counter for each execution
  function resetNodeIds() {
    nodeIdCounter = 0;
  }

  // Serialize list for snapshot (handles circular references)
  function serializeList(head, type = 'singly') {
    if (!head) return { nodes: [], connections: [] };

    const nodes = [];
    const connections = [];
    const visited = new Set();
    let current = head;
    let isCircular = false;

    while (current) {
      if (visited.has(current.id)) {
        // Detected circular reference
        isCircular = true;
        connections.push({
          from: nodes[nodes.length - 1]?.id,
          to: current.id,
          type: 'next',
          circular: true
        });
        break;
      }

      visited.add(current.id);
      nodes.push({
        id: current.id,
        value: current.value
      });

      if (current.next) {
        connections.push({
          from: current.id,
          to: current.next.id,
          type: 'next'
        });
      }

      if (type === 'doubly' && current.prev) {
        connections.push({
          from: current.id,
          to: current.prev.id,
          type: 'prev'
        });
      }

      current = current.next;
    }

    return { nodes, connections, isCircular };
  }

  // Create a list from an array of values
  function createList(values, type = 'singly') {
    if (!Array.isArray(values) || values.length === 0) {
      return null;
    }

    listType = type;

    if (isTracing) {
      trace.push({
        type: 'create_list_start',
        values,
        listType: type,
        step: trace.length,
        timestamp: Date.now()
      });
    }

    let head = null;
    let tail = null;

    for (const value of values) {
      const newNode = type === 'doubly' ? new DoublyListNode(value) : new ListNode(value);

      if (isTracing) {
        trace.push({
          type: 'create_node',
          node: { id: newNode.id, value: newNode.value },
          step: trace.length,
          timestamp: Date.now()
        });
      }

      if (!head) {
        head = newNode;
        tail = newNode;
      } else {
        tail.next = newNode;
        if (type === 'doubly') {
          newNode.prev = tail;
        }
        tail = newNode;

        if (isTracing) {
          trace.push({
            type: 'pointer_change',
            from: type === 'doubly' ? tail.prev.id : tail.id,
            to: newNode.id,
            pointerType: 'next',
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });
        }
      }
    }

    // Handle circular list
    if (type === 'circular' && head && tail) {
      tail.next = head;

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: tail.id,
          to: head.id,
          pointerType: 'next',
          circular: true,
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    currentHead = head;

    if (isTracing) {
      trace.push({
        type: 'create_list_complete',
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return head;
  }

  // Insert at head
  function insertAtHead(head, value, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'insert_head_start',
        value,
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    const newNode = type === 'doubly' ? new DoublyListNode(value) : new ListNode(value);

    if (isTracing) {
      trace.push({
        type: 'create_node',
        node: { id: newNode.id, value: newNode.value },
        step: trace.length,
        timestamp: Date.now()
      });
    }

    if (!head) {
      currentHead = newNode;

      if (isTracing) {
        trace.push({
          type: 'insert_head_complete',
          node: { id: newNode.id, value: newNode.value },
          listSnapshot: serializeList(newNode, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }

      return newNode;
    }

    // Handle circular list
    if (type === 'circular') {
      // Find the last node
      let tail = head;
      while (tail.next !== head) {
        tail = tail.next;
      }

      newNode.next = head;
      tail.next = newNode;

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: newNode.id,
          to: head.id,
          pointerType: 'next',
          listSnapshot: serializeList(newNode, type),
          step: trace.length,
          timestamp: Date.now()
        });

        trace.push({
          type: 'pointer_change',
          from: tail.id,
          to: newNode.id,
          pointerType: 'next',
          circular: true,
          listSnapshot: serializeList(newNode, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    } else {
      newNode.next = head;

      if (type === 'doubly') {
        head.prev = newNode;

        if (isTracing) {
          trace.push({
            type: 'pointer_change',
            from: head.id,
            to: newNode.id,
            pointerType: 'prev',
            listSnapshot: serializeList(newNode, type),
            step: trace.length,
            timestamp: Date.now()
          });
        }
      }

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: newNode.id,
          to: head.id,
          pointerType: 'next',
          listSnapshot: serializeList(newNode, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    currentHead = newNode;

    if (isTracing) {
      trace.push({
        type: 'insert_head_complete',
        node: { id: newNode.id, value: newNode.value },
        listSnapshot: serializeList(newNode, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return newNode;
  }

  // Insert at tail
  function insertAtTail(head, value, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'insert_tail_start',
        value,
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    const newNode = type === 'doubly' ? new DoublyListNode(value) : new ListNode(value);

    if (isTracing) {
      trace.push({
        type: 'create_node',
        node: { id: newNode.id, value: newNode.value },
        step: trace.length,
        timestamp: Date.now()
      });
    }

    if (!head) {
      currentHead = newNode;

      if (isTracing) {
        trace.push({
          type: 'insert_tail_complete',
          node: { id: newNode.id, value: newNode.value },
          listSnapshot: serializeList(newNode, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }

      return newNode;
    }

    // Find the tail
    let tail = head;
    let stepCount = 0;

    if (type === 'circular') {
      while (tail.next !== head) {
        if (isTracing && stepCount < 20) { // Limit tracing for long lists
          trace.push({
            type: 'visit',
            node: { id: tail.id, value: tail.value },
            operation: 'finding_tail',
            step: trace.length,
            timestamp: Date.now()
          });
        }
        tail = tail.next;
        stepCount++;
      }

      newNode.next = head;
      tail.next = newNode;

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: tail.id,
          to: newNode.id,
          pointerType: 'next',
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });

        trace.push({
          type: 'pointer_change',
          from: newNode.id,
          to: head.id,
          pointerType: 'next',
          circular: true,
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    } else {
      while (tail.next !== null) {
        if (isTracing && stepCount < 20) { // Limit tracing for long lists
          trace.push({
            type: 'visit',
            node: { id: tail.id, value: tail.value },
            operation: 'finding_tail',
            step: trace.length,
            timestamp: Date.now()
          });
        }
        tail = tail.next;
        stepCount++;
      }

      tail.next = newNode;

      if (type === 'doubly') {
        newNode.prev = tail;

        if (isTracing) {
          trace.push({
            type: 'pointer_change',
            from: newNode.id,
            to: tail.id,
            pointerType: 'prev',
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });
        }
      }

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: tail.id,
          to: newNode.id,
          pointerType: 'next',
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    if (isTracing) {
      trace.push({
        type: 'insert_tail_complete',
        node: { id: newNode.id, value: newNode.value },
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return head;
  }

  // Insert at position
  function insertAtPosition(head, value, position, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'insert_position_start',
        value,
        position,
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    if (position === 0) {
      return insertAtHead(head, value, type);
    }

    const newNode = type === 'doubly' ? new DoublyListNode(value) : new ListNode(value);

    if (isTracing) {
      trace.push({
        type: 'create_node',
        node: { id: newNode.id, value: newNode.value },
        step: trace.length,
        timestamp: Date.now()
      });
    }

    let current = head;
    let index = 0;

    // Navigate to position - 1
    while (current && index < position - 1) {
      if (isTracing) {
        trace.push({
          type: 'visit',
          node: { id: current.id, value: current.value },
          operation: 'finding_position',
          currentIndex: index,
          targetIndex: position - 1,
          step: trace.length,
          timestamp: Date.now()
        });
      }

      current = current.next;
      index++;

      // Handle circular list
      if (type === 'circular' && current === head) {
        break;
      }
    }

    if (!current) {
      // Position out of bounds, insert at tail
      return insertAtTail(head, value, type);
    }

    newNode.next = current.next;

    if (type === 'doubly') {
      if (current.next) {
        current.next.prev = newNode;
      }
      newNode.prev = current;

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: newNode.id,
          to: current.id,
          pointerType: 'prev',
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    current.next = newNode;

    if (isTracing) {
      trace.push({
        type: 'pointer_change',
        from: current.id,
        to: newNode.id,
        pointerType: 'next',
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });

      trace.push({
        type: 'insert_position_complete',
        node: { id: newNode.id, value: newNode.value },
        position,
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return head;
  }

  // Delete from head
  function deleteHead(head, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'delete_head_start',
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    if (!head) {
      if (isTracing) {
        trace.push({
          type: 'delete_head_complete',
          deletedNode: null,
          listSnapshot: null,
          step: trace.length,
          timestamp: Date.now()
        });
      }
      return null;
    }

    const deletedNode = head;
    let newHead = head.next;

    if (type === 'circular') {
      // Handle single node circular list
      if (head.next === head) {
        newHead = null;
      } else {
        // Find the last node and update its next pointer
        let tail = head;
        while (tail.next !== head) {
          tail = tail.next;
        }
        tail.next = newHead;

        if (isTracing) {
          trace.push({
            type: 'pointer_change',
            from: tail.id,
            to: newHead?.id || null,
            pointerType: 'next',
            circular: true,
            listSnapshot: serializeList(newHead, type),
            step: trace.length,
            timestamp: Date.now()
          });
        }
      }
    } else if (type === 'doubly' && newHead) {
      newHead.prev = null;

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: newHead.id,
          to: null,
          pointerType: 'prev',
          listSnapshot: serializeList(newHead, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    currentHead = newHead;

    if (isTracing) {
      trace.push({
        type: 'delete_node',
        deletedNode: { id: deletedNode.id, value: deletedNode.value },
        step: trace.length,
        timestamp: Date.now()
      });

      trace.push({
        type: 'delete_head_complete',
        deletedNode: { id: deletedNode.id, value: deletedNode.value },
        listSnapshot: serializeList(newHead, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return newHead;
  }

  // Delete from tail
  function deleteTail(head, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'delete_tail_start',
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    if (!head) {
      if (isTracing) {
        trace.push({
          type: 'delete_tail_complete',
          deletedNode: null,
          listSnapshot: null,
          step: trace.length,
          timestamp: Date.now()
        });
      }
      return null;
    }

    // Single node
    if (type === 'circular' && head.next === head) {
      const deletedNode = head;
      currentHead = null;

      if (isTracing) {
        trace.push({
          type: 'delete_node',
          deletedNode: { id: deletedNode.id, value: deletedNode.value },
          step: trace.length,
          timestamp: Date.now()
        });

        trace.push({
          type: 'delete_tail_complete',
          deletedNode: { id: deletedNode.id, value: deletedNode.value },
          listSnapshot: null,
          step: trace.length,
          timestamp: Date.now()
        });
      }

      return null;
    }

    if (!head.next || (type === 'circular' && head.next === head)) {
      return deleteHead(head, type);
    }

    // Find the second-to-last node
    let current = head;
    let stepCount = 0;

    if (type === 'doubly') {
      // For doubly linked list, traverse to the end
      while (current.next !== null) {
        if (isTracing && stepCount < 20) {
          trace.push({
            type: 'visit',
            node: { id: current.id, value: current.value },
            operation: 'finding_tail',
            step: trace.length,
            timestamp: Date.now()
          });
        }
        current = current.next;
        stepCount++;
      }

      const deletedNode = current;
      current.prev.next = null;

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: current.prev.id,
          to: null,
          pointerType: 'next',
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });

        trace.push({
          type: 'delete_node',
          deletedNode: { id: deletedNode.id, value: deletedNode.value },
          step: trace.length,
          timestamp: Date.now()
        });

        trace.push({
          type: 'delete_tail_complete',
          deletedNode: { id: deletedNode.id, value: deletedNode.value },
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }

      return head;
    } else {
      // For singly linked list, find second-to-last node
      if (type === 'circular') {
        while (current.next.next !== head) {
          if (isTracing && stepCount < 20) {
            trace.push({
              type: 'visit',
              node: { id: current.id, value: current.value },
              operation: 'finding_tail',
              step: trace.length,
              timestamp: Date.now()
            });
          }
          current = current.next;
          stepCount++;
        }

        const deletedNode = current.next;
        current.next = head;

        if (isTracing) {
          trace.push({
            type: 'pointer_change',
            from: current.id,
            to: head.id,
            pointerType: 'next',
            circular: true,
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });

          trace.push({
            type: 'delete_node',
            deletedNode: { id: deletedNode.id, value: deletedNode.value },
            step: trace.length,
            timestamp: Date.now()
          });

          trace.push({
            type: 'delete_tail_complete',
            deletedNode: { id: deletedNode.id, value: deletedNode.value },
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });
        }

        return head;
      } else {
        while (current.next && current.next.next !== null) {
          if (isTracing && stepCount < 20) {
            trace.push({
              type: 'visit',
              node: { id: current.id, value: current.value },
              operation: 'finding_tail',
              step: trace.length,
              timestamp: Date.now()
            });
          }
          current = current.next;
          stepCount++;
        }

        const deletedNode = current.next;
        current.next = null;

        if (isTracing) {
          trace.push({
            type: 'pointer_change',
            from: current.id,
            to: null,
            pointerType: 'next',
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });

          trace.push({
            type: 'delete_node',
            deletedNode: { id: deletedNode.id, value: deletedNode.value },
            step: trace.length,
            timestamp: Date.now()
          });

          trace.push({
            type: 'delete_tail_complete',
            deletedNode: { id: deletedNode.id, value: deletedNode.value },
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });
        }

        return head;
      }
    }
  }

  // Delete by value (first occurrence)
  function deleteByValue(head, value, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'delete_value_start',
        value,
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    if (!head) {
      if (isTracing) {
        trace.push({
          type: 'delete_value_complete',
          value,
          found: false,
          listSnapshot: null,
          step: trace.length,
          timestamp: Date.now()
        });
      }
      return null;
    }

    // Check if head needs to be deleted
    if (head.value === value) {
      return deleteHead(head, type);
    }

    let current = head;
    let stepCount = 0;
    const maxSteps = type === 'circular' ? 1000 : Infinity;

    while (current.next && stepCount < maxSteps) {
      if (isTracing && stepCount < 20) {
        trace.push({
          type: 'visit',
          node: { id: current.id, value: current.value },
          operation: 'searching',
          searchValue: value,
          step: trace.length,
          timestamp: Date.now()
        });
      }

      // Check for circular list completion
      if (type === 'circular' && current.next === head) {
        break;
      }

      if (current.next.value === value) {
        // Found the node to delete
        const deletedNode = current.next;

        if (type === 'doubly') {
          if (current.next.next) {
            current.next.next.prev = current;
          }
        }

        current.next = current.next.next;

        if (isTracing) {
          trace.push({
            type: 'pointer_change',
            from: current.id,
            to: current.next?.id || null,
            pointerType: 'next',
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });

          trace.push({
            type: 'delete_node',
            deletedNode: { id: deletedNode.id, value: deletedNode.value },
            step: trace.length,
            timestamp: Date.now()
          });

          trace.push({
            type: 'delete_value_complete',
            value,
            found: true,
            deletedNode: { id: deletedNode.id, value: deletedNode.value },
            listSnapshot: serializeList(head, type),
            step: trace.length,
            timestamp: Date.now()
          });
        }

        return head;
      }

      current = current.next;
      stepCount++;
    }

    if (isTracing) {
      trace.push({
        type: 'delete_value_complete',
        value,
        found: false,
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return head;
  }

  // Search for a node by value
  function search(head, value, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'search_start',
        value,
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    let current = head;
    let position = 0;
    let stepCount = 0;
    const maxSteps = type === 'circular' ? 1000 : Infinity;

    while (current && stepCount < maxSteps) {
      if (isTracing) {
        trace.push({
          type: 'visit',
          node: { id: current.id, value: current.value },
          operation: 'searching',
          searchValue: value,
          position,
          step: trace.length,
          timestamp: Date.now()
        });
      }

      if (current.value === value) {
        if (isTracing) {
          trace.push({
            type: 'found',
            node: { id: current.id, value: current.value },
            position,
            step: trace.length,
            timestamp: Date.now()
          });

          trace.push({
            type: 'search_complete',
            value,
            found: true,
            position,
            step: trace.length,
            timestamp: Date.now()
          });
        }

        return { node: current, position };
      }

      current = current.next;
      position++;
      stepCount++;

      // Check for circular list completion
      if (type === 'circular' && current === head) {
        break;
      }
    }

    if (isTracing) {
      trace.push({
        type: 'search_complete',
        value,
        found: false,
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return null;
  }

  // Reverse the list
  function reverse(head, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'reverse_start',
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    if (!head || !head.next) {
      if (isTracing) {
        trace.push({
          type: 'reverse_complete',
          listSnapshot: serializeList(head, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
      return head;
    }

    // Handle circular list: break the circle first
    if (type === 'circular') {
      let tail = head;
      while (tail.next !== head) {
        tail = tail.next;
      }
      tail.next = null; // Break the circle temporarily

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: tail.id,
          to: null,
          pointerType: 'next',
          note: 'breaking_circle',
          listSnapshot: serializeList(head, 'singly'),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    let prev = null;
    let current = head;
    let next = null;
    let stepCount = 0;

    while (current !== null) {
      if (isTracing && stepCount < 20) {
        trace.push({
          type: 'visit',
          node: { id: current.id, value: current.value },
          operation: 'reversing',
          step: trace.length,
          timestamp: Date.now()
        });
      }

      next = current.next;
      current.next = prev;

      if (type === 'doubly') {
        current.prev = next;
      }

      if (isTracing && stepCount < 20) {
        trace.push({
          type: 'pointer_change',
          from: current.id,
          to: prev?.id || null,
          pointerType: 'next',
          note: 'reversing',
          listSnapshot: serializeList(next || current, type === 'circular' ? 'singly' : type),
          step: trace.length,
          timestamp: Date.now()
        });
      }

      prev = current;
      current = next;
      stepCount++;
    }

    const newHead = prev;

    // Restore circular connection if needed
    if (type === 'circular') {
      let tail = newHead;
      while (tail.next !== null) {
        tail = tail.next;
      }
      tail.next = newHead;

      if (isTracing) {
        trace.push({
          type: 'pointer_change',
          from: tail.id,
          to: newHead.id,
          pointerType: 'next',
          circular: true,
          note: 'restoring_circle',
          listSnapshot: serializeList(newHead, type),
          step: trace.length,
          timestamp: Date.now()
        });
      }
    }

    currentHead = newHead;

    if (isTracing) {
      trace.push({
        type: 'reverse_complete',
        listSnapshot: serializeList(newHead, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return newHead;
  }

  // Traverse the list
  function traverse(head, type = 'singly') {
    listType = type;

    if (isTracing) {
      trace.push({
        type: 'traverse_start',
        listSnapshot: serializeList(head, type),
        step: trace.length,
        timestamp: Date.now()
      });
    }

    const result = [];
    let current = head;
    let stepCount = 0;
    const maxSteps = type === 'circular' ? 1000 : Infinity;

    while (current && stepCount < maxSteps) {
      if (isTracing) {
        trace.push({
          type: 'visit',
          node: { id: current.id, value: current.value },
          operation: 'traversing',
          position: result.length,
          step: trace.length,
          timestamp: Date.now()
        });
      }

      result.push(current.value);
      current = current.next;
      stepCount++;

      // Check for circular list completion
      if (type === 'circular' && current === head) {
        break;
      }
    }

    if (isTracing) {
      trace.push({
        type: 'traverse_complete',
        result,
        step: trace.length,
        timestamp: Date.now()
      });
    }

    return result;
  }

  // Execute user code with linked list tracing
  function execute(code, inputs) {
    // Reset state
    trace.length = 0;
    isTracing = true;
    currentHead = null;
    listType = inputs.listType || 'singly';
    resetNodeIds();

    try {
      // Create user function with tracing utilities
      const userFn = new Function(
        'head',
        'inputs',
        'createList',
        'insertAtHead',
        'insertAtTail',
        'insertAtPosition',
        'deleteHead',
        'deleteTail',
        'deleteByValue',
        'search',
        'reverse',
        'traverse',
        'ListNode',
        'DoublyListNode',
        `
        ${code}
        return solve(head, inputs, createList, insertAtHead, insertAtTail, insertAtPosition, deleteHead, deleteTail, deleteByValue, search, reverse, traverse, ListNode, DoublyListNode);
        `
      );

      const result = userFn(
        currentHead,
        inputs,
        createList,
        insertAtHead,
        insertAtTail,
        insertAtPosition,
        deleteHead,
        deleteTail,
        deleteByValue,
        search,
        reverse,
        traverse,
        ListNode,
        DoublyListNode
      );

      isTracing = false;

      // Update currentHead if result is a list node
      if (result && (result instanceof ListNode || result instanceof DoublyListNode)) {
        currentHead = result;
      } else if (result && result.head) {
        currentHead = result.head;
      }

      return {
        success: true,
        trace: [...trace],
        head: currentHead,
        listSnapshot: serializeList(currentHead, listType),
        listType,
        result
      };
    } catch (err) {
      isTracing = false;
      return {
        success: false,
        error: err.message,
        stack: err.stack,
        trace: [...trace],
        head: currentHead,
        listSnapshot: serializeList(currentHead, listType),
        listType
      };
    }
  }

  return {
    execute,
    ListNode,
    DoublyListNode,
    createList,
    insertAtHead,
    insertAtTail,
    insertAtPosition,
    deleteHead,
    deleteTail,
    deleteByValue,
    search,
    reverse,
    traverse,
    serializeList
  };
}

export { ListNode, DoublyListNode };
export default createLinkedListTracer;
