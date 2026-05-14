import { useRef, useEffect, useCallback } from 'react';

export default function DPGrid1D({
  trace,
  currentStep,
  selectedCell,
  onCellClick,
  dependencies,
}) {
  const gridRef = useRef(null);

  // Build what to display up to currentStep
  const visibleCells = {};
  for (let s = 0; s < currentStep; s++) {
    const t = trace[s];
    if (t) {
      visibleCells[t.key] = { value: t.value, step: s };
    }
  }

  // Determine which cells are dependency-highlighted
  const depKeys = new Set();
  if (selectedCell !== null && dependencies[selectedCell]) {
    dependencies[selectedCell].forEach((k) => depKeys.add(k));
  }

  // Find max index
  let maxIndex = 0;
  trace.forEach((t) => {
    if (t.index !== undefined && t.index > maxIndex) maxIndex = t.index;
  });

  const getCellState = (key, index) => {
    if (selectedCell === key) return 'state-selected';
    if (depKeys.has(key)) return 'state-dependency';

    const cell = visibleCells[key];
    if (!cell) return 'state-default';

    if (cell.step === currentStep - 1) return 'state-computing';
    if (cell.value === Infinity) return 'state-infinity';
    if (cell.step === 0 && index === 0) return 'state-base';
    return 'state-computed';
  };

  const formatValue = (val) => {
    if (val === Infinity) return '∞';
    if (val === undefined || val === null) return '—';
    if (typeof val === 'boolean') return val ? '✓' : '✗';
    return String(val);
  };

  const cells = [];
  for (let i = 0; i <= maxIndex; i++) {
    const key = `${i}`;
    const cell = visibleCells[key];
    const state = getCellState(key, i);

    cells.push(
      <div
        key={key}
        className={`dp-cell ${state}`}
        onClick={() => onCellClick(key)}
        id={`cell-${i}`}
        title={`dp[${i}]${cell ? ' = ' + formatValue(cell.value) : ''}`}
        style={{ animationDelay: `${i * 20}ms` }}
      >
        <span className="cell-value">
          {cell ? formatValue(cell.value) : '—'}
        </span>
        <span className="cell-index">{i}</span>
      </div>
    );
  }

  // Render dependency arrows
  const renderArrows = () => {
    if (selectedCell === null || !dependencies[selectedCell]) return null;

    const container = gridRef.current;
    if (!container) return null;

    const selectedEl = container.querySelector(`#cell-${selectedCell}`);
    if (!selectedEl) return null;

    const containerRect = container.getBoundingClientRect();
    const selRect = selectedEl.getBoundingClientRect();
    const selX = selRect.left + selRect.width / 2 - containerRect.left;
    const selY = selRect.top - containerRect.top;

    const arrows = [];
    dependencies[selectedCell].forEach((depKey, idx) => {
      const depEl = container.querySelector(`#cell-${depKey}`);
      if (!depEl) return;

      const depRect = depEl.getBoundingClientRect();
      const depX = depRect.left + depRect.width / 2 - containerRect.left;
      const depY = depRect.bottom - containerRect.top;

      // Curved path from dependency to selected
      const midY = Math.min(selY, depY) - 30 - idx * 8;
      const path = `M ${depX} ${depY} C ${depX} ${midY}, ${selX} ${midY}, ${selX} ${selY}`;

      arrows.push(
        <g key={depKey}>
          <path
            d={path}
            className="dep-arrow"
            style={{ animationDelay: `${idx * 100}ms` }}
            markerEnd="url(#arrowhead)"
          />
        </g>
      );
    });

    return (
      <svg className="arrow-overlay">
        <defs>
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="6"
            refX="8"
            refY="3"
            orient="auto"
          >
            <polygon
              points="0 0, 8 3, 0 6"
              className="dep-arrow-head"
              style={{ animation: 'none', opacity: 0.8 }}
            />
          </marker>
        </defs>
        {arrows}
      </svg>
    );
  };

  return (
    <div className="dp-grid-1d" ref={gridRef} id="dp-grid">
      <div className="grid-row">{cells}</div>
      {renderArrows()}
    </div>
  );
}
