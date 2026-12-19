// Mini SVG previews for visualizer cards

export function GraphPreview() {
  return (
    <svg viewBox="0 0 120 80" className="card-preview">
      {/* Nodes */}
      <circle cx="30" cy="25" r="8" fill="var(--accent-primary)" opacity="0.8" />
      <circle cx="60" cy="20" r="8" fill="var(--accent-primary)" opacity="0.8" />
      <circle cx="90" cy="30" r="8" fill="var(--accent-primary)" opacity="0.8" />
      <circle cx="45" cy="55" r="8" fill="var(--accent-secondary)" opacity="0.8" />
      <circle cx="75" cy="60" r="8" fill="var(--accent-tertiary)" opacity="0.8" />
      
      {/* Edges */}
      <line x1="30" y1="25" x2="60" y2="20" stroke="var(--accent-primary)" strokeWidth="2" opacity="0.4" />
      <line x1="60" y1="20" x2="90" y2="30" stroke="var(--accent-primary)" strokeWidth="2" opacity="0.4" />
      <line x1="30" y1="25" x2="45" y2="55" stroke="var(--accent-secondary)" strokeWidth="2" opacity="0.4" />
      <line x1="60" y1="20" x2="45" y2="55" stroke="var(--accent-secondary)" strokeWidth="2" opacity="0.4" />
      <line x1="90" y1="30" x2="75" y2="60" stroke="var(--accent-tertiary)" strokeWidth="2" opacity="0.4" />
    </svg>
  );
}

export function TreePreview() {
  return (
    <svg viewBox="0 0 120 80" className="card-preview">
      {/* Tree structure */}
      {/* Lines */}
      <line x1="60" y1="20" x2="35" y2="45" stroke="var(--accent-primary)" strokeWidth="2" opacity="0.4" />
      <line x1="60" y1="20" x2="85" y2="45" stroke="var(--accent-primary)" strokeWidth="2" opacity="0.4" />
      <line x1="35" y1="45" x2="20" y2="65" stroke="var(--accent-secondary)" strokeWidth="2" opacity="0.4" />
      <line x1="35" y1="45" x2="50" y2="65" stroke="var(--accent-secondary)" strokeWidth="2" opacity="0.4" />
      <line x1="85" y1="45" x2="70" y2="65" stroke="var(--accent-tertiary)" strokeWidth="2" opacity="0.4" />
      <line x1="85" y1="45" x2="100" y2="65" stroke="var(--accent-tertiary)" strokeWidth="2" opacity="0.4" />
      
      {/* Nodes */}
      <circle cx="60" cy="20" r="8" fill="var(--accent-primary)" opacity="0.9" />
      <circle cx="35" cy="45" r="7" fill="var(--accent-secondary)" opacity="0.8" />
      <circle cx="85" cy="45" r="7" fill="var(--accent-tertiary)" opacity="0.8" />
      <circle cx="20" cy="65" r="6" fill="var(--accent-secondary)" opacity="0.7" />
      <circle cx="50" cy="65" r="6" fill="var(--accent-secondary)" opacity="0.7" />
      <circle cx="70" cy="65" r="6" fill="var(--accent-tertiary)" opacity="0.7" />
      <circle cx="100" cy="65" r="6" fill="var(--accent-tertiary)" opacity="0.7" />
    </svg>
  );
}

export function SortingPreview() {
  return (
    <svg viewBox="0 0 120 80" className="card-preview">
      {/* Bar chart */}
      <rect x="10" y="50" width="12" height="30" fill="var(--accent-primary)" opacity="0.8" rx="2" />
      <rect x="26" y="35" width="12" height="45" fill="var(--accent-secondary)" opacity="0.8" rx="2" />
      <rect x="42" y="60" width="12" height="20" fill="var(--accent-tertiary)" opacity="0.8" rx="2" />
      <rect x="58" y="25" width="12" height="55" fill="var(--accent-primary)" opacity="0.9" rx="2" />
      <rect x="74" y="45" width="12" height="35" fill="var(--accent-secondary)" opacity="0.8" rx="2" />
      <rect x="90" y="20" width="12" height="60" fill="var(--accent-tertiary)" opacity="0.9" rx="2" />
      
      {/* Comparison indicators */}
      <circle cx="64" cy="18" r="4" fill="var(--accent-warning)" opacity="0.9" />
      <circle cx="96" cy="13" r="4" fill="var(--accent-warning)" opacity="0.9" />
    </svg>
  );
}

export function StackQueuePreview() {
  return (
    <svg viewBox="0 0 120 80" className="card-preview">
      {/* Stack on left */}
      <rect x="15" y="50" width="30" height="12" fill="var(--accent-primary)" opacity="0.8" rx="2" />
      <rect x="15" y="36" width="30" height="12" fill="var(--accent-primary)" opacity="0.7" rx="2" />
      <rect x="15" y="22" width="30" height="12" fill="var(--accent-primary)" opacity="0.6" rx="2" />
      
      {/* Queue on right */}
      <rect x="60" y="25" width="15" height="10" fill="var(--accent-secondary)" opacity="0.8" rx="2" />
      <rect x="77" y="25" width="15" height="10" fill="var(--accent-secondary)" opacity="0.7" rx="2" />
      <rect x="94" y="25" width="15" height="10" fill="var(--accent-secondary)" opacity="0.6" rx="2" />
      
      {/* Arrows */}
      <path d="M 30 15 L 30 10 L 25 15 L 30 20 L 30 15" fill="var(--accent-warning)" opacity="0.8" />
      <path d="M 55 30 L 50 30 L 55 25 L 60 30 L 55 30" fill="var(--accent-tertiary)" opacity="0.8" />
      
      {/* Labels */}
      <text x="30" y="68" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" opacity="0.7">Stack</text>
      <text x="84" y="48" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" opacity="0.7">Queue</text>
    </svg>
  );
}

export function LinkedListPreview() {
  return (
    <svg viewBox="0 0 120 80" className="card-preview">
      {/* Nodes */}
      <g>
        {/* Node 1 */}
        <rect x="8" y="32" width="22" height="16" fill="var(--accent-primary)" opacity="0.8" rx="2" />
        <line x1="19" y1="32" x2="19" y2="48" stroke="var(--bg-primary)" strokeWidth="1" />
        
        {/* Node 2 */}
        <rect x="49" y="32" width="22" height="16" fill="var(--accent-secondary)" opacity="0.8" rx="2" />
        <line x1="60" y1="32" x2="60" y2="48" stroke="var(--bg-primary)" strokeWidth="1" />
        
        {/* Node 3 */}
        <rect x="90" y="32" width="22" height="16" fill="var(--accent-tertiary)" opacity="0.8" rx="2" />
        <line x1="101" y1="32" x2="101" y2="48" stroke="var(--bg-primary)" strokeWidth="1" />
      </g>
      
      {/* Arrows */}
      <path d="M 30 40 L 46 40 M 42 37 L 46 40 L 42 43" stroke="var(--accent-warning)" strokeWidth="2" opacity="0.9" fill="none" />
      <path d="M 71 40 L 87 40 M 83 37 L 87 40 L 83 43" stroke="var(--accent-warning)" strokeWidth="2" opacity="0.9" fill="none" />
      
      {/* Head pointer */}
      <text x="8" y="22" fill="var(--text-secondary)" fontSize="8" opacity="0.7">head</text>
      <line x1="15" y1="24" x2="15" y2="30" stroke="var(--accent-warning)" strokeWidth="1.5" opacity="0.8" />
    </svg>
  );
}

export function DPPreview() {
  return (
    <svg viewBox="0 0 120 80" className="card-preview">
      {/* Grid */}
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row}>
          {[0, 1, 2, 3, 4, 5].map((col) => {
            const opacity = (row + col) % 2 === 0 ? 0.6 : 0.4;
            const color = row === 2 && col === 3 ? 'var(--accent-warning)' :
                         row === 1 && col === 2 ? 'var(--accent-secondary)' :
                         row < 2 ? 'var(--accent-primary)' : 'var(--accent-tertiary)';
            return (
              <rect
                key={col}
                x={15 + col * 15}
                y={15 + row * 12}
                width="14"
                height="11"
                fill={color}
                opacity={opacity}
                rx="1"
              />
            );
          })}
        </g>
      ))}
      
      {/* Arrow showing computation path */}
      <path 
        d="M 23 26 L 38 38 L 53 50" 
        stroke="var(--accent-warning)" 
        strokeWidth="2" 
        opacity="0.8" 
        fill="none"
        strokeDasharray="2,2"
      />
    </svg>
  );
}
