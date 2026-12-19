import { useState } from 'react';
import LinkedListCanvas from './LinkedListCanvas';

/**
 * Demo page for LinkedListCanvas component
 * Shows different types of linked lists with trace visualization
 */
export default function LinkedListCanvasDemo() {
  const [listType, setListType] = useState('singly');
  const [currentStep, setCurrentStep] = useState(0);

  // Sample singly linked list
  const singlyList = {
    id: 'node-0',
    value: 10,
    next: {
      id: 'node-1',
      value: 20,
      next: {
        id: 'node-2',
        value: 30,
        next: {
          id: 'node-3',
          value: 40,
          next: null
        }
      }
    }
  };

  // Sample doubly linked list
  const node0 = { id: 'node-0', value: 10, next: null, prev: null };
  const node1 = { id: 'node-1', value: 20, next: null, prev: node0 };
  const node2 = { id: 'node-2', value: 30, next: null, prev: node1 };
  node0.next = node1;
  node1.next = node2;
  const doublyList = node0;

  // Sample circular linked list
  const circNode0 = { id: 'node-0', value: 10, next: null };
  const circNode1 = { id: 'node-1', value: 20, next: null };
  const circNode2 = { id: 'node-2', value: 30, next: circNode0 };
  circNode0.next = circNode1;
  circNode1.next = circNode2;
  const circularList = circNode0;

  // Sample trace for visualization
  const trace = [
    {
      type: 'create_list_start',
      values: [10, 20, 30, 40],
      listType: 'singly',
      step: 0
    },
    {
      type: 'create_node',
      node: { id: 'node-0', value: 10 },
      step: 1
    },
    {
      type: 'create_node',
      node: { id: 'node-1', value: 20 },
      step: 2
    },
    {
      type: 'visit',
      node: { id: 'node-0', value: 10 },
      operation: 'searching',
      step: 3
    },
    {
      type: 'visit',
      node: { id: 'node-1', value: 20 },
      operation: 'searching',
      step: 4
    },
    {
      type: 'found',
      node: { id: 'node-1', value: 20 },
      position: 1,
      step: 5
    }
  ];

  const getList = () => {
    switch (listType) {
      case 'singly':
        return singlyList;
      case 'doubly':
        return doublyList;
      case 'circular':
        return circularList;
      default:
        return singlyList;
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Inter, sans-serif' }}>
      <h1>LinkedListCanvas Demo</h1>
      
      {/* List type selector */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px' }}>List Type:</label>
        <select 
          value={listType} 
          onChange={(e) => setListType(e.target.value)}
          style={{ padding: '5px 10px', fontSize: '14px' }}
        >
          <option value="singly">Singly Linked List</option>
          <option value="doubly">Doubly Linked List</option>
          <option value="circular">Circular Linked List</option>
        </select>
      </div>

      {/* Step controls */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px' }}>Current Step:</label>
        <button 
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          style={{ padding: '5px 15px', marginRight: '10px' }}
        >
          Previous
        </button>
        <span style={{ marginRight: '10px' }}>
          {currentStep + 1} / {trace.length}
        </span>
        <button 
          onClick={() => setCurrentStep(Math.min(trace.length - 1, currentStep + 1))}
          disabled={currentStep === trace.length - 1}
          style={{ padding: '5px 15px' }}
        >
          Next
        </button>
        <button 
          onClick={() => setCurrentStep(0)}
          style={{ padding: '5px 15px', marginLeft: '10px' }}
        >
          Reset
        </button>
      </div>

      {/* Canvas */}
      <div style={{ 
        border: '1px solid #e5e7eb', 
        borderRadius: '8px', 
        padding: '20px',
        background: '#f9fafb'
      }}>
        <LinkedListCanvas 
          trace={trace}
          currentStep={currentStep}
          head={getList()}
          listType={listType}
        />
      </div>

      {/* Information */}
      <div style={{ marginTop: '20px', padding: '15px', background: '#eff6ff', borderRadius: '8px' }}>
        <h3 style={{ margin: '0 0 10px 0' }}>Features:</h3>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          <li>✅ SVG-based rendering with smooth animations</li>
          <li>✅ Supports singly, doubly, and circular linked lists</li>
          <li>✅ Color-coded node states (inserting, deleting, current, searching)</li>
          <li>✅ Head and tail markers</li>
          <li>✅ NULL pointer indicators</li>
          <li>✅ Step-by-step trace visualization</li>
          <li>✅ Hover effects on nodes</li>
          <li>✅ Position indicators below each node</li>
        </ul>
      </div>
    </div>
  );
}
