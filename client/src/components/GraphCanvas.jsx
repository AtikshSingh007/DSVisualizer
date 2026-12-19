import { useEffect, useRef, useState } from 'react';
import { getCanvasColors, lightenColor, darkenColor, hexToRgba } from '../utils/canvasColors';

/**
 * GraphCanvas - Visualizes graph nodes and edges with algorithm execution
 */
export default function GraphCanvas({ trace, currentStep, graph }) {
  const canvasRef = useRef(null);
  const [nodePositions, setNodePositions] = useState({});
  const [hoveredNode, setHoveredNode] = useState(null);

  // Calculate node positions using force-directed layout
  useEffect(() => {
    if (!graph || !graph.nodes || graph.nodes.length === 0) return;

    const positions = {};
    const nodes = graph.nodes;
    const n = nodes.length;

    // Simple circular layout for small graphs
    if (n <= 12) {
      const centerX = 400;
      const centerY = 300;
      const radius = Math.min(250, 150 + n * 15);
      
      nodes.forEach((node, i) => {
        const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
        positions[node] = {
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle)
        };
      });
    } else {
      // Grid layout for larger graphs
      const cols = Math.ceil(Math.sqrt(n));
      const rows = Math.ceil(n / cols);
      const spacing = 80;
      const offsetX = (800 - cols * spacing) / 2 + 40;
      const offsetY = (600 - rows * spacing) / 2 + 40;

      nodes.forEach((node, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        positions[node] = {
          x: offsetX + col * spacing,
          y: offsetY + row * spacing
        };
      });
    }

    setNodePositions(positions);
  }, [graph]);

  // Draw graph on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !graph || Object.keys(nodePositions).length === 0) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Get theme-aware colors
    const colors = getCanvasColors();

    // Get current state from trace
    const currentTrace = trace.slice(0, currentStep + 1);
    const visitedNodes = new Set();
    const traversedEdges = new Set();

    currentTrace.forEach(step => {
      if (step.type === 'visit') {
        visitedNodes.add(step.node);
      } else if (step.type === 'traverse') {
        traversedEdges.add(`${step.from}-${step.to}`);
      }
    });

    // Get current step info
    const currentStepData = trace[currentStep];
    let highlightNode = null;
    let highlightEdge = null;

    if (currentStepData) {
      if (currentStepData.type === 'visit') {
        highlightNode = currentStepData.node;
      } else if (currentStepData.type === 'traverse') {
        highlightEdge = { from: currentStepData.from, to: currentStepData.to };
      }
    }

    // Draw edges
    graph.edges.forEach(edge => {
      const fromPos = nodePositions[edge.from];
      const toPos = nodePositions[edge.to];
      
      if (!fromPos || !toPos) return;

      const edgeKey = `${edge.from}-${edge.to}`;
      const isTraversed = traversedEdges.has(edgeKey);
      const isHighlight = highlightEdge && 
        highlightEdge.from === edge.from && 
        highlightEdge.to === edge.to;

      // Draw edge line
      ctx.beginPath();
      ctx.moveTo(fromPos.x, fromPos.y);
      ctx.lineTo(toPos.x, toPos.y);
      
      if (isHighlight) {
        ctx.strokeStyle = colors.warning;
        ctx.lineWidth = 3;
        ctx.shadowColor = colors.warning;
        ctx.shadowBlur = 10;
      } else if (isTraversed) {
        ctx.strokeStyle = colors.primary;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 0;
      } else {
        ctx.strokeStyle = hexToRgba(colors.textMuted, 0.3);
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 0;
      }
      
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Draw arrow
      const angle = Math.atan2(toPos.y - fromPos.y, toPos.x - fromPos.x);
      const arrowLength = 12;
      const nodeRadius = 20;
      
      const arrowX = toPos.x - nodeRadius * Math.cos(angle);
      const arrowY = toPos.y - nodeRadius * Math.sin(angle);

      ctx.beginPath();
      ctx.moveTo(arrowX, arrowY);
      ctx.lineTo(
        arrowX - arrowLength * Math.cos(angle - Math.PI / 6),
        arrowY - arrowLength * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        arrowX - arrowLength * Math.cos(angle + Math.PI / 6),
        arrowY - arrowLength * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fill();

      // Draw weight if present
      if (edge.weight !== undefined && edge.weight !== 1) {
        const midX = (fromPos.x + toPos.x) / 2;
        const midY = (fromPos.y + toPos.y) / 2;
        
        ctx.fillStyle = colors.bgTertiary;
        ctx.beginPath();
        ctx.arc(midX, midY, 12, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillStyle = colors.textPrimary;
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(edge.weight, midX, midY);
      }
    });

    // Draw nodes
    graph.nodes.forEach(node => {
      const pos = nodePositions[node];
      if (!pos) return;

      const isVisited = visitedNodes.has(node);
      const isHighlight = highlightNode === node;
      const isHovered = hoveredNode === node;
      const radius = 20;

      // Draw node circle with gradient
      const gradient = ctx.createRadialGradient(pos.x - 5, pos.y - 5, 0, pos.x, pos.y, radius);
      
      if (isHighlight) {
        gradient.addColorStop(0, colors.warning);
        gradient.addColorStop(1, darkenColor(colors.warning, 10));
        ctx.shadowColor = colors.warning;
        ctx.shadowBlur = 15;
      } else if (isVisited) {
        gradient.addColorStop(0, lightenColor(colors.primary, 15));
        gradient.addColorStop(1, colors.primary);
        ctx.shadowColor = colors.primary;
        ctx.shadowBlur = isHovered ? 12 : 8;
      } else {
        gradient.addColorStop(0, lightenColor(colors.bgTertiary, 10));
        gradient.addColorStop(1, colors.bgTertiary);
        ctx.shadowBlur = isHovered ? 8 : 0;
      }

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = gradient;
      ctx.fill();
      
      // Draw border
      ctx.strokeStyle = isHighlight ? colors.warning : 
                        isVisited ? lightenColor(colors.primary, 15) : 
                        colors.borderColor;
      ctx.lineWidth = isHighlight ? 3 : 2;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Draw node label
      ctx.fillStyle = colors.textPrimary;
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.toString(), pos.x, pos.y);
    });

  }, [trace, currentStep, graph, nodePositions, hoveredNode]);

  // Handle mouse hover
  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || Object.keys(nodePositions).length === 0) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let foundNode = null;
    for (const [node, pos] of Object.entries(nodePositions)) {
      const dx = x - pos.x;
      const dy = y - pos.y;
      if (dx * dx + dy * dy <= 400) { // 20px radius
        foundNode = Number(node);
        break;
      }
    }

    setHoveredNode(foundNode);
    canvas.style.cursor = foundNode !== null ? 'pointer' : 'default';
  };

  return (
    <div className="graph-canvas-container">
      <canvas
        ref={canvasRef}
        className="graph-canvas"
        style={{ width: '100%', height: '600px' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredNode(null)}
      />
      
      {currentStep < trace.length && trace[currentStep] && (
        <div className="graph-step-info">
          <div className="step-badge">Step {currentStep + 1} / {trace.length}</div>
          <div className="step-description">
            {trace[currentStep].type === 'visit' && (
              <span>🔍 Visiting node <strong>{trace[currentStep].node}</strong></span>
            )}
            {trace[currentStep].type === 'traverse' && (
              <span>➡️ Traversing edge <strong>{trace[currentStep].from}</strong> → <strong>{trace[currentStep].to}</strong></span>
            )}
            {trace[currentStep].type === 'write' && (
              <span>✏️ Updating {trace[currentStep].structure}[{trace[currentStep].index || trace[currentStep].key}] = {String(trace[currentStep].value)}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
