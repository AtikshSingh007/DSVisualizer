import { useRef, useEffect } from 'react';
import SortingCanvas from './SortingCanvas';
import '../styles/SplitViewCanvas.css';

/**
 * SplitViewCanvas - Displays two sorting visualizations side-by-side
 * with optional synchronized scrolling
 */
export default function SplitViewCanvas({
  leftTrace,
  rightTrace,
  currentStep,
  leftStats,
  rightStats,
  leftComplexity,
  rightComplexity,
  leftTitle,
  rightTitle,
  syncScroll = false
}) {
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);

  // Synchronized scrolling
  useEffect(() => {
    if (!syncScroll) return;

    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;

    if (!leftPanel || !rightPanel) return;

    const handleLeftScroll = () => {
      if (rightPanel.scrollTop !== leftPanel.scrollTop) {
        rightPanel.scrollTop = leftPanel.scrollTop;
      }
    };

    const handleRightScroll = () => {
      if (leftPanel.scrollTop !== rightPanel.scrollTop) {
        leftPanel.scrollTop = rightPanel.scrollTop;
      }
    };

    leftPanel.addEventListener('scroll', handleLeftScroll);
    rightPanel.addEventListener('scroll', handleRightScroll);

    return () => {
      leftPanel.removeEventListener('scroll', handleLeftScroll);
      rightPanel.removeEventListener('scroll', handleRightScroll);
    };
  }, [syncScroll]);

  return (
    <div className="split-view-canvas">
      {/* Left Panel */}
      <div className="split-canvas-panel left-canvas-panel">
        <div className="canvas-panel-header">
          <h3>{leftTitle || 'Left Algorithm'}</h3>
          {leftTrace.length > 0 && (
            <div className="panel-step-indicator">
              Step: {Math.min(currentStep, leftTrace.length - 1) + 1} / {leftTrace.length}
            </div>
          )}
        </div>
        <div className="canvas-panel-content" ref={leftPanelRef}>
          {leftTrace.length === 0 ? (
            <div className="canvas-empty-state">
              <span className="empty-icon">📊</span>
              <h4>Ready to Visualize</h4>
              <p>Run comparison to see visualization</p>
            </div>
          ) : (
            <SortingCanvas
              trace={leftTrace}
              currentStep={Math.min(currentStep, leftTrace.length - 1)}
              stats={leftStats}
              complexity={leftComplexity}
            />
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="split-canvas-divider"></div>

      {/* Right Panel */}
      <div className="split-canvas-panel right-canvas-panel">
        <div className="canvas-panel-header">
          <h3>{rightTitle || 'Right Algorithm'}</h3>
          {rightTrace.length > 0 && (
            <div className="panel-step-indicator">
              Step: {Math.min(currentStep, rightTrace.length - 1) + 1} / {rightTrace.length}
            </div>
          )}
        </div>
        <div className="canvas-panel-content" ref={rightPanelRef}>
          {rightTrace.length === 0 ? (
            <div className="canvas-empty-state">
              <span className="empty-icon">📊</span>
              <h4>Ready to Visualize</h4>
              <p>Run comparison to see visualization</p>
            </div>
          ) : (
            <SortingCanvas
              trace={rightTrace}
              currentStep={Math.min(currentStep, rightTrace.length - 1)}
              stats={rightStats}
              complexity={rightComplexity}
            />
          )}
        </div>
      </div>
    </div>
  );
}
