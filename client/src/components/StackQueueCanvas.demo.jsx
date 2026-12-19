import { useState } from 'react';
import StackQueueCanvas from './StackQueueCanvas';

/**
 * Demo page to manually test StackQueueCanvas visualizations
 * Run with: npm run dev and navigate to this component
 */
export default function StackQueueCanvasDemo() {
  const [structureType, setStructureType] = useState('stack');
  const [currentStep, setCurrentStep] = useState(-1);

  // Sample data for each structure type
  const sampleData = {
    stack: {
      structure: [10, 20, 30, 40, 50],
      trace: [
        { type: 'push', value: 10, index: 0 },
        { type: 'push', value: 20, index: 1 },
        { type: 'push', value: 30, index: 2 },
        { type: 'push', value: 40, index: 3 },
        { type: 'push', value: 50, index: 4 },
        { type: 'peek', value: 50, index: 4 },
        { type: 'pop', value: 50, index: 4 },
      ]
    },
    queue: {
      structure: [100, 200, 300, 400],
      trace: [
        { type: 'enqueue', value: 100, index: 0 },
        { type: 'enqueue', value: 200, index: 1 },
        { type: 'enqueue', value: 300, index: 2 },
        { type: 'enqueue', value: 400, index: 3 },
        { type: 'front', value: 100, index: 0 },
        { type: 'dequeue', value: 100, index: 0 },
      ]
    },
    deque: {
      structure: [5, 10, 15, 20, 25],
      trace: [
        { type: 'push', value: 15, index: 0, description: 'pushFront(15)' },
        { type: 'push', value: 20, index: 1, description: 'pushBack(20)' },
        { type: 'push', value: 10, index: 0, description: 'pushFront(10)' },
        { type: 'push', value: 25, index: 3, description: 'pushBack(25)' },
        { type: 'push', value: 5, index: 0, description: 'pushFront(5)' },
      ]
    },
    priorityQueue: {
      structure: [
        { value: 1, priority: 1 },
        { value: 3, priority: 3 },
        { value: 5, priority: 5 },
        { value: 7, priority: 7 },
        { value: 9, priority: 9 },
        { value: 2, priority: 2 },
        { value: 4, priority: 4 },
      ],
      trace: [
        { type: 'insert', value: 1, priority: 1, index: 0 },
        { type: 'insert', value: 3, priority: 3, index: 1 },
        { type: 'insert', value: 5, priority: 5, index: 2 },
        { type: 'insert', value: 7, priority: 7, index: 3 },
        { type: 'insert', value: 9, priority: 9, index: 4 },
        { type: 'insert', value: 2, priority: 2, index: 5 },
        { type: 'insert', value: 4, priority: 4, index: 6 },
        { type: 'access', value: 1, priority: 1, index: 0, description: 'peek()' },
        { type: 'remove', value: 1, priority: 1, index: 0 },
      ]
    }
  };

  const data = sampleData[structureType];

  return (
    <div style={{ padding: '2rem', background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>
        StackQueueCanvas Demo
      </h1>

      {/* Controls */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        justifyContent: 'center', 
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        <button
          className={structureType === 'stack' ? 'btn btn-primary' : 'btn'}
          onClick={() => { setStructureType('stack'); setCurrentStep(-1); }}
        >
          Stack
        </button>
        <button
          className={structureType === 'queue' ? 'btn btn-primary' : 'btn'}
          onClick={() => { setStructureType('queue'); setCurrentStep(-1); }}
        >
          Queue
        </button>
        <button
          className={structureType === 'deque' ? 'btn btn-primary' : 'btn'}
          onClick={() => { setStructureType('deque'); setCurrentStep(-1); }}
        >
          Deque
        </button>
        <button
          className={structureType === 'priorityQueue' ? 'btn btn-primary' : 'btn'}
          onClick={() => { setStructureType('priorityQueue'); setCurrentStep(-1); }}
        >
          Priority Queue
        </button>
      </div>

      {/* Playback Controls */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        marginBottom: '2rem',
        alignItems: 'center'
      }}>
        <button
          className="btn"
          onClick={() => setCurrentStep(Math.max(-1, currentStep - 1))}
          disabled={currentStep <= -1}
        >
          ◄ Previous
        </button>
        
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
          Step: {currentStep + 1} / {data.trace.length}
        </span>

        <button
          className="btn"
          onClick={() => setCurrentStep(Math.min(data.trace.length - 1, currentStep + 1))}
          disabled={currentStep >= data.trace.length - 1}
        >
          Next ►
        </button>

        <button
          className="btn btn-danger"
          onClick={() => setCurrentStep(-1)}
        >
          Reset
        </button>
      </div>

      {/* Canvas */}
      <StackQueueCanvas
        structure={data.structure}
        trace={data.trace}
        currentStep={currentStep}
        structureType={structureType}
      />

      {/* Info */}
      <div style={{ 
        marginTop: '2rem', 
        padding: '1rem',
        background: 'var(--bg-glass)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        maxWidth: '800px',
        margin: '2rem auto'
      }}>
        <h3>Current Structure: {structureType}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Use the controls above to switch between different data structures and step through their operations.
        </p>
      </div>
    </div>
  );
}
