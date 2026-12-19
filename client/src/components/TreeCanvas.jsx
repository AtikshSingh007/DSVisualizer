import { useRef, useState, useMemo } from 'react';
import { getCanvasColors, getNodeColor, getNodeBorderColor } from '../utils/canvasColors';

/**
 * TreeCanvas - Visualizes binary trees with algorithm execution
 * Supports BST, AVL, and Red-Black trees with animations
 */
export default function TreeCanvas({ trace, currentStep, root, treeType = 'bst' }) {
  const svgRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  
  // Get theme-aware colors
  const colors = getCanvasColors();

  // Calculate tree layout using simplified Reingold-Tilford algorithm
  const nodePositions = useMemo(() => {
    if (!root) return {};

    const positions = {};
    const LEVEL_HEIGHT = 80;
    const MIN_H_SPACING = 50;

    // Calculate subtree widths for optimal spacing
    function calculateWidth(node) {
      if (!node) return 0;
      if (!node.left && !node.right) return 1;
      return calculateWidth(node.left) + calculateWidth(node.right);
    }

    // Position nodes recursively
    function positionNode(node, level, leftBound, rightBound) {
      if (!node) return;

      const x = (leftBound + rightBound) / 2;
      const y = 60 + level * LEVEL_HEIGHT;
      
      positions[node.id] = { x, y, level, value: node.value };

      if (node.left || node.right) {
        const leftWidth = calculateWidth(node.left);
        const rightWidth = calculateWidth(node.right);
        const totalWidth = leftWidth + rightWidth;
        const availableWidth = rightBound - leftBound;

        if (node.left) {
          const leftSpace = totalWidth > 0 ? (leftWidth / totalWidth) * availableWidth : availableWidth / 2;
          positionNode(node.left, level + 1, leftBound, leftBound + leftSpace);
        }

        if (node.right) {
          const rightSpace = totalWidth > 0 ? (rightWidth / totalWidth) * availableWidth : availableWidth / 2;
          positionNode(node.right, level + 1, rightBound - rightSpace, rightBound);
        }
      }
    }

    // Calculate tree dimensions
    const treeWidth = Math.max(400, calculateWidth(root) * MIN_H_SPACING);
    const svgWidth = treeWidth + 100;
    const centerX = svgWidth / 2;
    
    positionNode(root, 0, centerX - treeWidth / 2, centerX + treeWidth / 2);
    
    return positions;
  }, [root]);

  // Get current step state from trace
  const getNodeState = (nodeId) => {
    if (!trace || currentStep < 0) return 'default';

    const currentTrace = trace.slice(0, currentStep + 1);
    const currentStepData = trace[currentStep];

    // Check if this node is currently highlighted
    if (currentStepData) {
      // Check by node ID
      if (currentStepData.node && currentStepData.node.id === nodeId) {
        if (currentStepData.type === 'visit' || currentStepData.type === 'compare') {
          return 'comparing';
        }
      }
      
      // Check for creation
      if (currentStepData.type === 'create_node' && currentStepData.node.id === nodeId) {
        return 'inserting';
      }

      // Check for deletion
      if (currentStepData.type === 'delete_node' && currentStepData.node.id === nodeId) {
        return 'deleting';
      }

      // Check for rotation
      if (currentStepData.type === 'rotate') {
        if (currentStepData.pivot && currentStepData.pivot.id === nodeId) {
          return 'rotating';
        }
        if (currentStepData.newRoot && currentStepData.newRoot.id === nodeId) {
          return 'rotating';
        }
      }
    }

    // Check if this node was visited in previous steps
    const wasVisited = currentTrace.some(step => 
      (step.type === 'visit' || step.type === 'compare') && 
      step.node && step.node.id === nodeId
    );

    if (wasVisited) return 'visited';
    return 'default';
  };

  // Collect all nodes from tree structure
  const collectNodes = (node, nodes = []) => {
    if (!node) return nodes;
    nodes.push(node);
    collectNodes(node.left, nodes);
    collectNodes(node.right, nodes);
    return nodes;
  };

  // Collect all edges from tree structure
  const collectEdges = (node, edges = []) => {
    if (!node) return edges;
    if (node.left) {
      edges.push({ from: node.id, to: node.left.id, side: 'left' });
      collectEdges(node.left, edges);
    }
    if (node.right) {
      edges.push({ from: node.id, to: node.right.id, side: 'right' });
      collectEdges(node.right, edges);
    }
    return edges;
  };

  const nodes = root ? collectNodes(root) : [];
  const edges = root ? collectEdges(root) : [];

  // Handle mouse hover
  const handleMouseMove = (e) => {
    if (!svgRef.current || Object.keys(nodePositions).length === 0) return;

    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

    let foundNode = null;
    for (const [nodeId, pos] of Object.entries(nodePositions)) {
      const dx = svgP.x - pos.x;
      const dy = svgP.y - pos.y;
      if (dx * dx + dy * dy <= 625) { // 25px radius
        foundNode = Number(nodeId);
        break;
      }
    }

    setHoveredNode(foundNode);
  };

  // Get node color based on tree type and state - now uses theme-aware colors
  const getNodeColorForState = (node, state) => {
    // State-based colors (highest priority)
    if (state === 'visiting' || state === 'comparing') return colors.warning;
    if (state === 'inserting') return colors.success;
    if (state === 'deleting') return colors.secondary;
    if (state === 'rotating') return colors.tertiary;
    if (state === 'visited') return colors.primary;

    // Red-Black tree colors
    if (treeType === 'rb' && node.color) {
      return node.color === 'RED' ? '#ef4444' : colors.bgTertiary;
    }

    // Default color
    return colors.bgTertiary;
  };

  const getNodeBorderColorForState = (node, state) => {
    if (state === 'visiting' || state === 'comparing') return colors.warning;
    if (state === 'inserting') return colors.success;
    if (state === 'deleting') return colors.secondary;
    if (state === 'rotating') return colors.tertiary;
    if (state === 'visited') return colors.cellBase;
    
    if (treeType === 'rb' && node.color === 'RED') {
      return '#fca5a5';
    }
    
    return colors.borderColor;
  };

  // Get current step description
  const getCurrentStepDescription = () => {
    if (!trace || currentStep < 0 || currentStep >= trace.length) return null;
    
    const step = trace[currentStep];
    
    if (step.type === 'visit') {
      return `🔍 Visiting node ${step.node}`;
    }
    if (step.type === 'insert') {
      return `➕ Inserting value ${step.value}`;
    }
    if (step.type === 'delete') {
      return `➖ Deleting value ${step.value}`;
    }
    if (step.type === 'compare') {
      return `⚖️ Comparing at node ${step.node}`;
    }
    if (step.type === 'rotate') {
      return `🔄 ${step.direction} rotation at node ${step.node}`;
    }
    if (step.type === 'traverse') {
      return `➡️ ${step.order || 'Traversing'}: ${step.node}`;
    }
    
    return step.description || 'Processing...';
  };

  if (!root) {
    return (
      <div className="empty-state" style={{ height: '500px' }}>
        <div className="empty-icon">🌳</div>
        <h3>No Tree to Display</h3>
        <p>Build a tree by running the visualization above.</p>
      </div>
    );
  }

  // Calculate SVG dimensions
  const maxLevel = Math.max(...Object.values(nodePositions).map(p => p.level), 0);
  const svgHeight = Math.max(400, 60 + (maxLevel + 1) * 80 + 60);
  const svgWidth = Math.max(600, ...Object.values(nodePositions).map(p => p.x)) + 100;

  return (
    <div className="tree-canvas-container">
      <svg
        ref={svgRef}
        className="tree-canvas"
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        style={{ width: '100%', height: '100%', minHeight: '500px' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredNode(null)}
      >
        {/* Define gradients and markers */}
        <defs>
          <linearGradient id="nodeGradientDefault" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="100%" stopColor="#1f2937" />
          </linearGradient>
          <linearGradient id="nodeGradientVisited" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="nodeGradientActive" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Render edges */}
        <g className="edges">
          {edges.map((edge, idx) => {
            const fromPos = nodePositions[edge.from];
            const toPos = nodePositions[edge.to];
            
            if (!fromPos || !toPos) return null;

            // Create curved path
            const midY = (fromPos.y + toPos.y) / 2;
            const path = `M ${fromPos.x} ${fromPos.y + 25} Q ${fromPos.x} ${midY}, ${toPos.x} ${toPos.y - 25}`;

            return (
              <path
                key={`edge-${edge.from}-${edge.to}`}
                d={path}
                stroke="rgba(156, 163, 175, 0.3)"
                strokeWidth="2"
                fill="none"
                className="tree-edge"
                style={{
                  transition: 'stroke 0.3s ease',
                  opacity: 0,
                  animation: `fadeIn 0.4s ease ${idx * 0.05}s forwards`
                }}
              />
            );
          })}
        </g>

        {/* Render nodes */}
        <g className="nodes">
          {nodes.map((node, idx) => {
            const pos = nodePositions[node.id];
            if (!pos) return null;

            const state = getNodeState(node.id);
            const isHovered = hoveredNode === node.id;
            const radius = 25;
            const fillColor = getNodeColorForState(node, state);
            const borderColor = getNodeBorderColorForState(node, state);

            return (
              <g
                key={`node-${node.id}`}
                className={`tree-node state-${state}`}
                style={{
                  cursor: 'pointer',
                  opacity: 0,
                  animation: `treeNodeAppear 0.4s ease ${idx * 0.05 + 0.2}s forwards`
                }}
              >
                {/* Node circle with shadow */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={radius}
                  fill={fillColor}
                  stroke={borderColor}
                  strokeWidth={state !== 'default' ? 3 : 2}
                  filter={state !== 'default' || isHovered ? 'url(#glow)' : 'none'}
                  style={{
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                    transformOrigin: `${pos.x}px ${pos.y}px`
                  }}
                />

                {/* Node value */}
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                  fontFamily="Inter, sans-serif"
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {node.value}
                </text>

                {/* AVL height indicator */}
                {treeType === 'avl' && node.height !== undefined && (
                  <text
                    x={pos.x + radius + 8}
                    y={pos.y - radius - 5}
                    textAnchor="start"
                    fill="#38bdf8"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    style={{ pointerEvents: 'none', userSelect: 'none' }}
                  >
                    h:{node.height}
                  </text>
                )}

                {/* Red-Black tree color indicator (small circle) */}
                {treeType === 'rb' && node.color && (
                  <circle
                    cx={pos.x}
                    cy={pos.y - radius - 10}
                    r="5"
                    fill={node.color === 'RED' ? '#ef4444' : '#1f2937'}
                    stroke={node.color === 'RED' ? '#fca5a5' : '#4b5563'}
                    strokeWidth="1"
                  />
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Step information overlay */}
      {trace && currentStep >= 0 && currentStep < trace.length && (
        <div className="graph-step-info">
          <div className="step-badge">
            Step {currentStep + 1} / {trace.length}
          </div>
          <div className="step-description">
            {getCurrentStepDescription()}
          </div>
        </div>
      )}

      {/* Add CSS animations */}
      <style>{`
        @keyframes treeNodeAppear {
          from { opacity: 0; transform: scale(0.5) translateY(-20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .tree-edge {
          transition: stroke 0.3s ease, stroke-width 0.3s ease;
        }

        .tree-node circle {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .tree-node:hover circle {
          filter: url(#glow);
        }
      `}</style>
    </div>
  );
}
