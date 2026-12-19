import { useState, useEffect } from 'react';
import ComplexityGraph from './ComplexityGraph';
import ComplexityBadge from './ComplexityBadge';
import ComplexityModal from './ComplexityModal';
import './ComplexityPanel.css';

/**
 * ComplexityPanel Component
 * 
 * Toggleable floating panel that displays:
 * - Complexity graph
 * - Complexity badge
 * - Toggle button
 * - Saves preference in localStorage
 * 
 * @param {Object} props
 * @param {Object} props.complexityData - Data from complexity tracker
 * @param {boolean} props.defaultVisible - Default visibility state
 * @param {string} props.position - Panel position: 'right', 'left', 'bottom'
 */
function ComplexityPanel({ 
  complexityData = null,
  defaultVisible = true,
  position = 'right'
}) {
  const [isVisible, setIsVisible] = useState(() => {
    // Load preference from localStorage
    const stored = localStorage.getItem('complexity-panel-visible');
    return stored !== null ? stored === 'true' : defaultVisible;
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  // Save preference to localStorage
  useEffect(() => {
    localStorage.setItem('complexity-panel-visible', isVisible.toString());
  }, [isVisible]);

  // Toggle visibility
  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  // Toggle minimized state
  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  // Open complexity modal
  const handleBadgeClick = () => {
    if (complexityData) {
      setIsModalOpen(true);
    }
  };

  // If no data provided, don't render
  if (!complexityData) {
    return null;
  }

  const { actualData, complexity, inputSize, algorithmName, totalOperations } = complexityData;

  return (
    <>
      {/* Toggle Button (always visible) */}
      <button
        className={`complexity-toggle-button ${position} ${isVisible ? 'active' : ''}`}
        onClick={handleToggle}
        title={isVisible ? 'Hide Complexity Panel' : 'Show Complexity Panel'}
        aria-label={isVisible ? 'Hide Complexity Panel' : 'Show Complexity Panel'}
      >
        <span className="toggle-icon">📊</span>
        <span className="toggle-label">Complexity</span>
      </button>

      {/* Floating Panel */}
      {isVisible && (
        <div 
          className={`complexity-panel ${position} ${isMinimized ? 'minimized' : ''}`}
          role="complementary"
          aria-label="Algorithm Complexity Panel"
        >
          {/* Panel Header */}
          <div className="complexity-panel-header">
            <div className="panel-header-left">
              <span className="panel-icon">📊</span>
              <h3 className="panel-title">Complexity Analysis</h3>
            </div>
            
            <div className="panel-header-actions">
              <button
                className="panel-action-button"
                onClick={handleMinimize}
                title={isMinimized ? 'Expand' : 'Minimize'}
                aria-label={isMinimized ? 'Expand panel' : 'Minimize panel'}
              >
                {isMinimized ? '▲' : '▼'}
              </button>
              
              <button
                className="panel-action-button panel-close"
                onClick={handleToggle}
                title="Close"
                aria-label="Close complexity panel"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Panel Content */}
          {!isMinimized && (
            <div className="complexity-panel-content">
              {/* Complexity Badge */}
              <div className="panel-section">
                <ComplexityBadge
                  complexity={complexity}
                  showLabel={false}
                  onClick={handleBadgeClick}
                  size="large"
                />
              </div>

              {/* Quick Stats */}
              <div className="panel-section panel-stats">
                <div className="stat-row">
                  <span className="stat-label">Total Operations:</span>
                  <span className="stat-value">{totalOperations || 0}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Input Size (n):</span>
                  <span className="stat-value">{inputSize || 0}</span>
                </div>
              </div>

              {/* Complexity Graph */}
              {actualData && actualData.length > 0 && (
                <div className="panel-section panel-graph">
                  <ComplexityGraph
                    actualData={actualData}
                    complexity={complexity}
                    inputSize={inputSize}
                    algorithmName={algorithmName}
                    showTheoretical={true}
                  />
                </div>
              )}

              {/* Info Text */}
              <div className="panel-section panel-info">
                <p className="info-text">
                  Click the complexity badge to learn more about {complexity}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Complexity Modal */}
      <ComplexityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        complexity={complexity}
      />
    </>
  );
}

/**
 * ComplexityToggleButton Component
 * 
 * Standalone toggle button for pages without the full panel
 */
export function ComplexityToggleButton({ onClick, isActive = false }) {
  return (
    <button
      className={`complexity-toggle-button standalone ${isActive ? 'active' : ''}`}
      onClick={onClick}
      title="Toggle Complexity Visualization"
      aria-label="Toggle Complexity Visualization"
    >
      <span className="toggle-icon">📊</span>
      <span className="toggle-label">Complexity</span>
    </button>
  );
}

export default ComplexityPanel;
