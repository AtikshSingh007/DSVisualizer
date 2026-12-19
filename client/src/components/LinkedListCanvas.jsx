import { useRef, useState, useMemo } from 'react';

/**
 * LinkedListCanvas - Visualizes linked lists with algorithm execution
 * Supports singly, doubly, and circular linked lists with animations
 */
export default function LinkedListCanvas({ trace, currentStep, head, listType = 'singly' }) {
  const svgRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  // Constants for layout
  const NODE_WIDTH = 80;
  const NODE_HEIGHT = 60;
  const NODE_SPACING = 150;
  const START_X = 100;
  const START_Y = 200;
  const MARKER_OFFSET = 50;

  // Collect all nodes from the linked list
  const collectNodes = useMemo(() => {
    if (!head) return [];

    const nodes = [];
    const visited = new Set();
    let current = head;
    let position = 0;

    while (current && position < 50) { // Limit to prevent infinite loops
      if (visited.has(current.id)) {
        // Circular reference detected
        break;
      }

      visited.add(current.id);
      nodes.push({
        ...current,
        position,
        x: START_X + position * NODE_SPACING,
        y: START_Y
      });

      current = current.next;
      position++;
    }

    return nodes;
  }, [head]);

  // Collect connections/pointers
  const connections = useMemo(() => {
    if (!head) return [];

    const conns = [];
    const visited = new Set();
    let current = head;
    let position = 0;

    while (current && position < 50) {
      if (visited.has(current.id)) {
        // Circular connection
        if (listType === 'circular' && current === head) {
          const lastNode = collectNodes[collectNodes.length - 1];
          if (lastNode) {
            conns.push({
              from: lastNode.id,
              to: current.id,
              type: 'next',
              circular: true,
              fromX: lastNode.x,
              fromY: lastNode.y,
              toX: collectNodes[0].x,
              toY: collectNodes[0].y
            });
          }
        }
        break;
      }

      visited.add(current.id);

      if (current.next) {
        const fromNode = collectNodes.find(n => n.id === current.id);
        const toNode = collectNodes.find(n => n.id === current.next.id);

        if (fromNode && toNode) {
          conns.push({
            from: current.id,
            to: current.next.id,
            type: 'next',
            fromX: fromNode.x,
            fromY: fromNode.y,
            toX: toNode.x,
            toY: toNode.y
          });
        }
      }

      // Add prev pointer for doubly linked list
      if (listType === 'doubly' && current.prev) {
        const fromNode = collectNodes.find(n => n.id === current.id);
        const toNode = collectNodes.find(n => n.id === current.prev.id);

        if (fromNode && toNode) {
          conns.push({
            from: current.id,
            to: current.prev.id,
            type: 'prev',
            fromX: fromNode.x,
            fromY: fromNode.y,
            toX: toNode.x,
            toY: toNode.y
          });
        }
      }

      current = current.next;
      position++;
    }

    return conns;
  }, [head, listType, collectNodes]);

  // Get node state based on current trace step
  const getNodeState = (nodeId) => {
    if (!trace || currentStep < 0) return 'default';

    const currentStepData = trace[currentStep];
    if (!currentStepData) return 'default';

    // Check if this node is being created
    if (currentStepData.type === 'create_node' && 
        currentStepData.node && currentStepData.node.id === nodeId) {
      return 'inserting';
    }

    // Check if this node is being deleted
    if (currentStepData.type === 'delete_node' && 
        currentStepData.deletedNode && currentStepData.deletedNode.id === nodeId) {
      return 'deleting';
    }

    // Check if this node is currently being visited
    if (currentStepData.type === 'visit' && 
        currentStepData.node && currentStepData.node.id === nodeId) {
      
      // Determine specific operation
      if (currentStepData.operation === 'searching') {
        return 'searching';
      }
      return 'current';
    }

    // Check if this node was found in a search
    if (currentStepData.type === 'found' && 
        currentStepData.node && currentStepData.node.id === nodeId) {
      return 'searching';
    }

    return 'default';
  };

  // Get node color based on state
  const getNodeColor = (state) => {
    switch (state) {
      case 'inserting':
        return '#34d399'; // Green
      case 'deleting':
        return '#f472b6'; // Pink
      case 'current':
        return '#fbbf24'; // Yellow
      case 'searching':
        return '#38bdf8'; // Blue
      default:
        return '#374151'; // Gray
    }
  };

  const getNodeBorderColor = (state) => {
    switch (state) {
      case 'inserting':
        return '#10b981';
      case 'deleting':
        return '#ec4899';
      case 'current':
        return '#f59e0b';
      case 'searching':
        return '#0ea5e9';
      default:
        return '#6b7280';
    }
  };

  // Handle mouse hover
  const handleMouseMove = (e) => {
    if (!svgRef.current || collectNodes.length === 0) return;

    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

    let foundNode = null;
    for (const node of collectNodes) {
      const inBoundsX = svgP.x >= node.x - NODE_WIDTH / 2 && 
                        svgP.x <= node.x + NODE_WIDTH / 2;
      const inBoundsY = svgP.y >= node.y - NODE_HEIGHT / 2 && 
                        svgP.y <= node.y + NODE_HEIGHT / 2;
      
      if (inBoundsX && inBoundsY) {
        foundNode = node.id;
        break;
      }
    }

    setHoveredNode(foundNode);
  };

  // Get current step description
  const getCurrentStepDescription = () => {
    if (!trace || currentStep < 0 || currentStep >= trace.length) return null;
    
    const step = trace[currentStep];
    
    if (step.type === 'visit') {
      const operation = step.operation || 'visiting';
      return `🔍 ${operation.charAt(0).toUpperCase() + operation.slice(1)} node ${step.node?.value}`;
    }
    if (step.type === 'create_node') {
      return `➕ Creating node with value ${step.node?.value}`;
    }
    if (step.type === 'delete_node') {
      return `➖ Deleting node with value ${step.deletedNode?.value}`;
    }
    if (step.type === 'pointer_change') {
      return `🔗 Updating ${step.pointerType} pointer`;
    }
    if (step.type === 'found') {
      return `✓ Found value ${step.node?.value} at position ${step.position}`;
    }
    if (step.type === 'search_start') {
      return `🔍 Searching for value ${step.value}`;
    }
    if (step.type === 'search_complete') {
      return step.found 
        ? `✓ Found value ${step.value}` 
        : `✗ Value ${step.value} not found`;
    }
    if (step.type === 'reverse_start') {
      return `🔄 Reversing list`;
    }
    if (step.type === 'reverse_complete') {
      return `✓ List reversed`;
    }
    
    return step.description || 'Processing...';
  };

  if (!head) {
    return (
      <div className="empty-state" style={{ height: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="empty-icon" style={{ fontSize: '64px', marginBottom: '16px' }}>🔗</div>
        <h3 style={{ margin: '0 0 8px 0', color: '#1f2937' }}>No Linked List to Display</h3>
        <p style={{ margin: 0, color: '#6b7280' }}>Create a list by running the visualization above.</p>
      </div>
    );
  }

  // Calculate SVG dimensions
  const svgWidth = Math.max(800, START_X + collectNodes.length * NODE_SPACING + 100);
  const svgHeight = 400;

  return (
    <div className="linked-list-canvas-container">
      <svg
        ref={svgRef}
        className="linked-list-canvas"
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        style={{ width: '100%', height: '100%', minHeight: '400px' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredNode(null)}
      >
        {/* Define markers for arrows */}
        <defs>
          <marker
            id="arrowhead-next"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
          </marker>
          <marker
            id="arrowhead-prev"
            markerWidth="10"
            markerHeight="10"
            refX="1"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <polygon points="10 0, 0 3, 10 6" fill="#8b5cf6" />
          </marker>
          <marker
            id="arrowhead-circular"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
          </marker>
          <linearGradient id="nodeGradientDefault" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4b5563" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Head marker */}
        {collectNodes.length > 0 && (
          <g className="head-marker">
            <text
              x={collectNodes[0].x}
              y={collectNodes[0].y - NODE_HEIGHT / 2 - 20}
              textAnchor="middle"
              fill="#8b5cf6"
              fontSize="14"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              HEAD
            </text>
            <line
              x1={collectNodes[0].x}
              y1={collectNodes[0].y - NODE_HEIGHT / 2 - 15}
              x2={collectNodes[0].x}
              y2={collectNodes[0].y - NODE_HEIGHT / 2 - 5}
              stroke="#8b5cf6"
              strokeWidth="2"
              markerEnd="url(#arrowhead-next)"
            />
          </g>
        )}

        {/* Tail marker (for non-circular lists) */}
        {collectNodes.length > 0 && listType !== 'circular' && (
          <g className="tail-marker">
            <text
              x={collectNodes[collectNodes.length - 1].x}
              y={collectNodes[collectNodes.length - 1].y - NODE_HEIGHT / 2 - 20}
              textAnchor="middle"
              fill="#8b5cf6"
              fontSize="14"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              TAIL
            </text>
            <line
              x1={collectNodes[collectNodes.length - 1].x}
              y1={collectNodes[collectNodes.length - 1].y - NODE_HEIGHT / 2 - 15}
              x2={collectNodes[collectNodes.length - 1].x}
              y2={collectNodes[collectNodes.length - 1].y - NODE_HEIGHT / 2 - 5}
              stroke="#8b5cf6"
              strokeWidth="2"
              markerEnd="url(#arrowhead-next)"
            />
          </g>
        )}

        {/* Render connections/arrows */}
        <g className="connections">
          {connections.map((conn, idx) => {
            if (conn.circular) {
              // Render curved circular arrow
              const radius = 60;
              const arcPath = `M ${conn.fromX + NODE_WIDTH / 2} ${conn.fromY - NODE_HEIGHT / 2}
                              Q ${conn.fromX + NODE_WIDTH / 2 + radius} ${conn.fromY - NODE_HEIGHT / 2 - radius},
                                ${conn.toX - NODE_WIDTH / 2} ${conn.toY - NODE_HEIGHT / 2}`;
              
              return (
                <path
                  key={`conn-${idx}`}
                  d={arcPath}
                  stroke="#10b981"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead-circular)"
                  className="connection-arrow circular"
                  style={{
                    opacity: 0,
                    animation: `fadeIn 0.4s ease ${idx * 0.1}s forwards`
                  }}
                />
              );
            }

            if (conn.type === 'prev') {
              // Render backward arrow (below the nodes)
              const startX = conn.fromX - NODE_WIDTH / 2;
              const startY = conn.fromY + NODE_HEIGHT / 2 + 15;
              const endX = conn.toX + NODE_WIDTH / 2;
              const endY = conn.toY + NODE_HEIGHT / 2 + 15;

              return (
                <line
                  key={`conn-${idx}`}
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead-prev)"
                  className="connection-arrow prev"
                  style={{
                    opacity: 0,
                    animation: `fadeIn 0.4s ease ${idx * 0.1}s forwards`
                  }}
                />
              );
            }

            // Render forward arrow (next pointer)
            const startX = conn.fromX + NODE_WIDTH / 2;
            const startY = conn.fromY;
            const endX = conn.toX - NODE_WIDTH / 2;
            const endY = conn.toY;

            return (
              <line
                key={`conn-${idx}`}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="#3b82f6"
                strokeWidth="2"
                markerEnd="url(#arrowhead-next)"
                className="connection-arrow next"
                style={{
                  opacity: 0,
                  animation: `fadeIn 0.4s ease ${idx * 0.1}s forwards`
                }}
              />
            );
          })}
        </g>

        {/* Render nodes */}
        <g className="nodes">
          {collectNodes.map((node, idx) => {
            const state = getNodeState(node.id);
            const isHovered = hoveredNode === node.id;
            const fillColor = getNodeColor(state);
            const borderColor = getNodeBorderColor(state);

            return (
              <g
                key={`node-${node.id}`}
                className={`linked-list-node state-${state}`}
                style={{
                  cursor: 'pointer',
                  opacity: 0,
                  animation: `nodeAppear 0.4s ease ${idx * 0.1 + 0.2}s forwards`
                }}
              >
                {/* Node rectangle with shadow */}
                <rect
                  x={node.x - NODE_WIDTH / 2}
                  y={node.y - NODE_HEIGHT / 2}
                  width={NODE_WIDTH}
                  height={NODE_HEIGHT}
                  rx="8"
                  fill={fillColor}
                  stroke={borderColor}
                  strokeWidth={state !== 'default' ? 3 : 2}
                  filter={state !== 'default' || isHovered ? 'url(#glow)' : 'none'}
                  style={{
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                    transformOrigin: `${node.x}px ${node.y}px`
                  }}
                />

                {/* Node value */}
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="white"
                  fontSize="18"
                  fontWeight="bold"
                  fontFamily="Inter, sans-serif"
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {node.value}
                </text>

                {/* Node ID label (small, below value) */}
                <text
                  x={node.x}
                  y={node.y + 15}
                  textAnchor="middle"
                  fill="rgba(255, 255, 255, 0.6)"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {node.id}
                </text>

                {/* Position indicator */}
                <text
                  x={node.x}
                  y={node.y + NODE_HEIGHT / 2 + 25}
                  textAnchor="middle"
                  fill="#6b7280"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  [{node.position}]
                </text>
              </g>
            );
          })}
        </g>

        {/* Null pointer indicators */}
        {collectNodes.length > 0 && listType !== 'circular' && (
          <g className="null-indicator">
            <text
              x={collectNodes[collectNodes.length - 1].x + NODE_WIDTH / 2 + 40}
              y={collectNodes[collectNodes.length - 1].y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#9ca3af"
              fontSize="16"
              fontWeight="bold"
              fontFamily="JetBrains Mono, monospace"
            >
              NULL
            </text>
          </g>
        )}
      </svg>

      {/* Step information overlay */}
      {trace && currentStep >= 0 && currentStep < trace.length && (
        <div className="graph-step-info" style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '12px 20px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 10
        }}>
          <div className="step-badge" style={{
            background: '#8b5cf6',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            Step {currentStep + 1} / {trace.length}
          </div>
          <div className="step-description" style={{
            fontSize: '14px',
            color: '#1f2937',
            fontWeight: '500'
          }}>
            {getCurrentStepDescription()}
          </div>
        </div>
      )}

      {/* Add CSS animations */}
      <style>{`
        @keyframes nodeAppear {
          from { opacity: 0; transform: scale(0.5) translateY(-20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .connection-arrow {
          transition: stroke 0.3s ease, stroke-width 0.3s ease;
        }

        .linked-list-node rect {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .linked-list-node:hover rect {
          filter: url(#glow);
        }

        .linked-list-canvas-container {
          position: relative;
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  );
}
