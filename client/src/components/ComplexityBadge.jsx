import { useState } from 'react';
import './ComplexityBadge.css';

/**
 * ComplexityBadge Component
 * 
 * Displays Big-O notation with color coding:
 * - Green: O(1), O(log n) - Excellent
 * - Yellow: O(n), O(n log n) - Good
 * - Orange: O(n²) - Moderate
 * - Red: O(n³), O(2^n), O(n!) - Poor
 * 
 * @param {Object} props
 * @param {string} props.complexity - Big-O notation (e.g., 'O(n²)', 'O(n log n)')
 * @param {boolean} props.showLabel - Whether to show "Time Complexity:" label
 * @param {Function} props.onClick - Optional click handler (e.g., to open modal)
 * @param {string} props.size - Size variant: 'small', 'medium', 'large'
 */
function ComplexityBadge({ 
  complexity = 'O(n)', 
  showLabel = false,
  onClick = null,
  size = 'medium'
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Determine color category based on complexity
  const getComplexityCategory = (comp) => {
    const normalized = comp.toLowerCase().replace(/\s/g, '');
    
    // Excellent - Green
    if (normalized === 'o(1)' || normalized === 'o(logn)') {
      return 'excellent';
    }
    
    // Good - Yellow/Green
    if (normalized === 'o(n)' || normalized === 'o(nlogn)') {
      return 'good';
    }
    
    // Moderate - Orange
    if (normalized === 'o(n²)' || normalized === 'o(n^2)') {
      return 'moderate';
    }
    
    // Poor - Red
    if (normalized === 'o(n³)' || normalized === 'o(n^3)' || 
        normalized === 'o(2^n)' || normalized === 'o(n!)') {
      return 'poor';
    }
    
    // Default to good
    return 'good';
  };

  const category = getComplexityCategory(complexity);
  const isClickable = onClick !== null;

  const handleClick = () => {
    if (isClickable && onClick) {
      onClick();
    }
  };

  const handleKeyDown = (e) => {
    if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div 
      className={`complexity-badge-wrapper ${size}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role={isClickable ? 'button' : 'status'}
      tabIndex={isClickable ? 0 : -1}
      aria-label={`Time complexity: ${complexity}${isClickable ? '. Click for details.' : ''}`}
    >
      {showLabel && (
        <span className="complexity-label">Time Complexity:</span>
      )}
      
      <div className={`complexity-badge ${category} ${isClickable ? 'clickable' : ''} ${isHovered ? 'hovered' : ''}`}>
        <span className="complexity-icon">
          {category === 'excellent' && '⚡'}
          {category === 'good' && '✓'}
          {category === 'moderate' && '⚠️'}
          {category === 'poor' && '🐌'}
        </span>
        
        <span className="complexity-text">{complexity}</span>
        
        {isClickable && (
          <span className="complexity-info-icon">ℹ️</span>
        )}
      </div>
      
      {isClickable && isHovered && (
        <div className="complexity-tooltip">
          Click to learn more about {complexity}
        </div>
      )}
    </div>
  );
}

/**
 * ComplexityBadgeGroup Component
 * 
 * Displays multiple complexity badges (e.g., time + space)
 */
export function ComplexityBadgeGroup({ 
  timeComplexity, 
  spaceComplexity,
  onTimeClick = null,
  onSpaceClick = null 
}) {
  return (
    <div className="complexity-badge-group">
      {timeComplexity && (
        <div className="badge-group-item">
          <span className="badge-group-label">Time:</span>
          <ComplexityBadge 
            complexity={timeComplexity} 
            onClick={onTimeClick}
            size="small"
          />
        </div>
      )}
      
      {spaceComplexity && (
        <div className="badge-group-item">
          <span className="badge-group-label">Space:</span>
          <ComplexityBadge 
            complexity={spaceComplexity} 
            onClick={onSpaceClick}
            size="small"
          />
        </div>
      )}
    </div>
  );
}

export default ComplexityBadge;
