import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LinkedListCanvas from './LinkedListCanvas';

describe('LinkedListCanvas', () => {
  it('renders empty state when no head provided', () => {
    render(<LinkedListCanvas trace={[]} currentStep={0} head={null} listType="singly" />);
    
    expect(screen.getByText('No Linked List to Display')).toBeInTheDocument();
    expect(screen.getByText('Create a list by running the visualization above.')).toBeInTheDocument();
  });

  it('renders singly linked list nodes', () => {
    const head = {
      id: 'node-0',
      value: 1,
      next: {
        id: 'node-1',
        value: 2,
        next: {
          id: 'node-2',
          value: 3,
          next: null
        }
      }
    };

    const { container } = render(
      <LinkedListCanvas trace={[]} currentStep={0} head={head} listType="singly" />
    );

    // Check SVG is rendered
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();

    // Check nodes are rendered
    const nodes = container.querySelectorAll('.linked-list-node');
    expect(nodes.length).toBe(3);
  });

  it('renders doubly linked list with prev pointers', () => {
    const node1 = { id: 'node-0', value: 1, next: null, prev: null };
    const node2 = { id: 'node-1', value: 2, next: null, prev: node1 };
    node1.next = node2;

    const { container } = render(
      <LinkedListCanvas trace={[]} currentStep={0} head={node1} listType="doubly" />
    );

    // Check both forward and backward arrows
    const arrows = container.querySelectorAll('.connection-arrow');
    expect(arrows.length).toBeGreaterThan(0);
  });

  it('renders circular linked list', () => {
    const node1 = { id: 'node-0', value: 1, next: null };
    const node2 = { id: 'node-1', value: 2, next: node1 };
    node1.next = node2; // Create circular reference

    const { container } = render(
      <LinkedListCanvas trace={[]} currentStep={0} head={node1} listType="circular" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();

    // Should have nodes rendered
    const nodes = container.querySelectorAll('.linked-list-node');
    expect(nodes.length).toBe(2);
  });

  it('shows step description when trace is provided', () => {
    const head = {
      id: 'node-0',
      value: 1,
      next: null
    };

    const trace = [
      {
        type: 'visit',
        node: { id: 'node-0', value: 1 },
        operation: 'searching',
        step: 0
      }
    ];

    render(
      <LinkedListCanvas trace={trace} currentStep={0} head={head} listType="singly" />
    );

    expect(screen.getByText(/Searching node 1/i)).toBeInTheDocument();
  });

  it('highlights node based on current step', () => {
    const head = {
      id: 'node-0',
      value: 1,
      next: {
        id: 'node-1',
        value: 2,
        next: null
      }
    };

    const trace = [
      {
        type: 'create_node',
        node: { id: 'node-0', value: 1 },
        step: 0
      }
    ];

    const { container } = render(
      <LinkedListCanvas trace={trace} currentStep={0} head={head} listType="singly" />
    );

    // Check that the node has the correct state class
    const insertingNode = container.querySelector('.state-inserting');
    expect(insertingNode).toBeInTheDocument();
  });

  it('renders head marker', () => {
    const head = {
      id: 'node-0',
      value: 1,
      next: null
    };

    render(
      <LinkedListCanvas trace={[]} currentStep={0} head={head} listType="singly" />
    );

    expect(screen.getByText('HEAD')).toBeInTheDocument();
  });

  it('renders tail marker for non-circular lists', () => {
    const head = {
      id: 'node-0',
      value: 1,
      next: {
        id: 'node-1',
        value: 2,
        next: null
      }
    };

    render(
      <LinkedListCanvas trace={[]} currentStep={0} head={head} listType="singly" />
    );

    expect(screen.getByText('TAIL')).toBeInTheDocument();
  });

  it('renders NULL indicator at the end', () => {
    const head = {
      id: 'node-0',
      value: 1,
      next: null
    };

    render(
      <LinkedListCanvas trace={[]} currentStep={0} head={head} listType="singly" />
    );

    expect(screen.getByText('NULL')).toBeInTheDocument();
  });
});
