import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StackQueueCanvas from './StackQueueCanvas';

describe('StackQueueCanvas', () => {
  it('renders empty state for empty stack', () => {
    render(<StackQueueCanvas structure={[]} structureType="stack" trace={[]} currentStep={0} />);
    expect(screen.getByText(/Stack is empty/i)).toBeTruthy();
  });

  it('renders empty state for empty queue', () => {
    render(<StackQueueCanvas structure={[]} structureType="queue" trace={[]} currentStep={0} />);
    expect(screen.getByText(/Queue is empty/i)).toBeTruthy();
  });

  it('renders empty state for empty deque', () => {
    render(<StackQueueCanvas structure={[]} structureType="deque" trace={[]} currentStep={0} />);
    expect(screen.getByText(/Deque is empty/i)).toBeTruthy();
  });

  it('renders empty state for empty priority queue', () => {
    render(<StackQueueCanvas structure={[]} structureType="priorityQueue" trace={[]} currentStep={0} />);
    expect(screen.getByText(/Priority Queue is empty/i)).toBeTruthy();
  });

  it('renders stack with elements', () => {
    const structure = [1, 2, 3];
    render(<StackQueueCanvas structure={structure} structureType="stack" trace={[]} currentStep={-1} />);
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('2')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
  });

  it('renders queue with elements', () => {
    const structure = [10, 20, 30];
    render(<StackQueueCanvas structure={structure} structureType="queue" trace={[]} currentStep={-1} />);
    expect(screen.getByText('10')).toBeTruthy();
    expect(screen.getByText('20')).toBeTruthy();
    expect(screen.getByText('30')).toBeTruthy();
  });

  it('renders deque with elements', () => {
    const structure = [5, 10, 15];
    render(<StackQueueCanvas structure={structure} structureType="deque" trace={[]} currentStep={-1} />);
    expect(screen.getByText('5')).toBeTruthy();
    expect(screen.getByText('10')).toBeTruthy();
    expect(screen.getByText('15')).toBeTruthy();
  });

  it('renders priority queue with elements', () => {
    const structure = [{ value: 1, priority: 10 }, { value: 2, priority: 5 }];
    render(<StackQueueCanvas structure={structure} structureType="priorityQueue" trace={[]} currentStep={-1} />);
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('2')).toBeTruthy();
  });

  it('shows step information when trace is provided', () => {
    const structure = [1, 2, 3];
    const trace = [
      { type: 'push', value: 1, index: 0 },
      { type: 'push', value: 2, index: 1 }
    ];
    render(<StackQueueCanvas structure={structure} structureType="stack" trace={trace} currentStep={0} />);
    expect(screen.getByText(/Step 1 \/ 2/i)).toBeTruthy();
  });

  it('renders unknown structure type with error message', () => {
    render(<StackQueueCanvas structure={[1, 2]} structureType="unknown" trace={[]} currentStep={-1} />);
    expect(screen.getByText(/Unknown Structure Type/i)).toBeTruthy();
  });
});
