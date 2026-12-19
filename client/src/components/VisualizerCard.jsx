import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import VanillaTilt from 'vanilla-tilt';

export default function VisualizerCard({ visualizer, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const element = cardRef.current;
    
    if (element) {
      VanillaTilt.init(element, {
        max: 8,
        speed: 400,
        glare: true,
        'max-glare': 0.2,
        scale: 1.02,
        gyroscope: false,
      });
    }

    return () => {
      if (element?.vanillaTilt) {
        element.vanillaTilt.destroy();
      }
    };
  }, []);

  const { 
    icon, 
    title, 
    description, 
    link, 
    status, 
    algorithmCount = 0,
    difficulties = { easy: 0, medium: 0, hard: 0 },
    userProgress = 0,
    PreviewComponent 
  } = visualizer;

  return (
    <div 
      ref={cardRef} 
      className="visualizer-card animate-in"
      style={{ animationDelay: `${index * 80}ms` }}
      data-tilt
    >
      {/* Preview thumbnail at top */}
      <div className="card-preview-container">
        {PreviewComponent && <PreviewComponent />}
      </div>

      {/* Algorithm count badge */}
      <div className="card-badge">
        <span className="badge-count">{algorithmCount}</span>
        <span className="badge-label">algos</span>
      </div>

      {/* Progress ring around icon */}
      <div className="card-icon-container">
        <svg className="progress-ring" width="80" height="80">
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="rgba(139, 92, 246, 0.2)"
            strokeWidth="3"
          />
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="3"
            strokeDasharray={`${2 * Math.PI * 34}`}
            strokeDashoffset={`${2 * Math.PI * 34 * (1 - userProgress / 100)}`}
            strokeLinecap="round"
            transform="rotate(-90 40 40)"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="card-icon">{icon}</div>
      </div>

      {/* Title and description */}
      <h3>{title}</h3>
      <p>{description}</p>

      {/* Difficulty distribution chips */}
      <div className="difficulty-chips">
        {difficulties.easy > 0 && (
          <span className="difficulty-chip easy">
            <span className="chip-dot"></span>
            Easy: {difficulties.easy}
          </span>
        )}
        {difficulties.medium > 0 && (
          <span className="difficulty-chip medium">
            <span className="chip-dot"></span>
            Med: {difficulties.medium}
          </span>
        )}
        {difficulties.hard > 0 && (
          <span className="difficulty-chip hard">
            <span className="chip-dot"></span>
            Hard: {difficulties.hard}
          </span>
        )}
      </div>

      {/* Status indicator */}
      <div className={`card-status ${status}`}>
        {status === 'available' ? '● Available' : '○ Coming Soon'}
      </div>

      {/* Hover buttons */}
      <div className="card-actions">
        <Link to={link} className="card-btn primary">
          🚀 Launch
        </Link>
        <Link to={`${link}?demo=true`} className="card-btn secondary">
          👁️ Demo
        </Link>
      </div>
    </div>
  );
}
