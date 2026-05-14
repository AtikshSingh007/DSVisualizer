import { useRef } from 'react';

export default function DPGrid2D({
  trace,
  currentStep,
  selectedCell,
  onCellClick,
  dependencies,
  labels,
}) {
  const gridRef = useRef(null);

  // Build visible cells up to currentStep
  const visibleCells = {};
  for (let s = 0; s < currentStep; s++) {
    const t = trace[s];
    if (t) {
      visibleCells[t.key] = { value: t.value, step: s };
    }
  }

  // Dependency highlighting
  const depKeys = new Set();
  if (selectedCell !== null && dependencies[selectedCell]) {
    dependencies[selectedCell].forEach((k) => depKeys.add(k));
  }

  // Find grid dimensions
  let maxRow = 0, maxCol = 0;
  trace.forEach((t) => {
    if (t.row !== undefined && t.row > maxRow) maxRow = t.row;
    if (t.col !== undefined && t.col > maxCol) maxCol = t.col;
  });

  const getCellState = (key, row, col) => {
    if (selectedCell === key) return 'state-selected';
    if (depKeys.has(key)) return 'state-dependency';

    const cell = visibleCells[key];
    if (!cell) return 'state-default';

    if (cell.step === currentStep - 1) return 'state-computing';
    if (cell.value === Infinity) return 'state-infinity';
    if (row === 0 && col === 0) return 'state-base';
    return 'state-computed';
  };

  const formatValue = (val) => {
    if (val === Infinity) return '∞';
    if (val === undefined || val === null) return '—';
    return String(val);
  };

  // SVG arrows for 2D
  const renderArrows = () => {
    if (selectedCell === null || !dependencies[selectedCell]) return null;

    const container = gridRef.current;
    if (!container) return null;

    const selectedEl = container.querySelector(`[data-key="${selectedCell}"]`);
    if (!selectedEl) return null;

    const containerRect = container.getBoundingClientRect();
    const selRect = selectedEl.getBoundingClientRect();
    const selCX = selRect.left + selRect.width / 2 - containerRect.left;
    const selCY = selRect.top + selRect.height / 2 - containerRect.top;

    const arrows = [];
    dependencies[selectedCell].forEach((depKey, idx) => {
      const depEl = container.querySelector(`[data-key="${depKey}"]`);
      if (!depEl) return;

      const depRect = depEl.getBoundingClientRect();
      const depCX = depRect.left + depRect.width / 2 - containerRect.left;
      const depCY = depRect.top + depRect.height / 2 - containerRect.top;

      arrows.push(
        <g key={depKey}>
          <line
            x1={depCX}
            y1={depCY}
            x2={selCX}
            y2={selCY}
            className="dep-arrow"
            style={{ animationDelay: `${idx * 80}ms` }}
            markerEnd="url(#arrowhead2d)"
          />
        </g>
      );
    });

    return (
      <svg className="arrow-overlay">
        <defs>
          <marker
            id="arrowhead2d"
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

  // Build table rows
  const rows = [];
  for (let i = 0; i <= maxRow; i++) {
    const cols = [];
    for (let j = 0; j <= maxCol; j++) {
      const key = `${i},${j}`;
      const cell = visibleCells[key];
      const state = getCellState(key, i, j);

      cols.push(
        <td key={key}>
          <div
            className={`dp-cell ${state}`}
            onClick={() => onCellClick(key)}
            data-key={key}
            title={`dp[${i}][${j}]${cell ? ' = ' + formatValue(cell.value) : ''}`}
          >
            <span className="cell-value">
              {cell ? formatValue(cell.value) : '—'}
            </span>
          </div>
        </td>
      );
    }

    rows.push(
      <tr key={i}>
        <td>
          <div className="header-cell">
            {labels?.rowLabels ? labels.rowLabels[i] : i}
          </div>
        </td>
        {cols}
      </tr>
    );
  }

  // Column headers
  const colHeaders = [];
  colHeaders.push(<th key="corner"><div className="header-cell"></div></th>);
  for (let j = 0; j <= maxCol; j++) {
    colHeaders.push(
      <th key={j}>
        <div className="header-cell">
          {labels?.colLabels ? labels.colLabels[j] : j}
        </div>
      </th>
    );
  }

  return (
    <div className="dp-grid-2d" ref={gridRef} id="dp-grid">
      <table className="grid-table">
        <thead>
          <tr>{colHeaders}</tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
      {renderArrows()}
    </div>
  );
}
