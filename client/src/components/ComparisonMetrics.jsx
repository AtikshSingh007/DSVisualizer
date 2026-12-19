import { useMemo } from 'react';
import '../styles/ComparisonMetrics.css';

/**
 * ComparisonMetrics - Side-by-side performance comparison panel
 * Displays real-time statistics and highlights the winner
 */
export default function ComparisonMetrics({
  leftStats,
  rightStats,
  leftComplexity,
  rightComplexity,
  leftTitle,
  rightTitle,
  leftTrace = [],
  rightTrace = []
}) {
  // Calculate winners for each metric
  const winners = useMemo(() => {
    return {
      comparisons: leftStats.comparisons < rightStats.comparisons ? 'left' : 
                   rightStats.comparisons < leftStats.comparisons ? 'right' : 'tie',
      swaps: leftStats.swaps < rightStats.swaps ? 'left' : 
             rightStats.swaps < leftStats.swaps ? 'right' : 'tie',
      accesses: leftStats.arrayAccesses < rightStats.arrayAccesses ? 'left' : 
                rightStats.arrayAccesses < leftStats.arrayAccesses ? 'right' : 'tie',
      steps: leftTrace.length < rightTrace.length ? 'left' : 
             rightTrace.length < leftTrace.length ? 'right' : 'tie'
    };
  }, [leftStats, rightStats, leftTrace.length, rightTrace.length]);

  // Calculate overall winner based on key metrics
  const overallWinner = useMemo(() => {
    const scores = { left: 0, right: 0 };
    
    // Weight different metrics
    if (winners.comparisons === 'left') scores.left += 2;
    else if (winners.comparisons === 'right') scores.right += 2;
    
    if (winners.swaps === 'left') scores.left += 2;
    else if (winners.swaps === 'right') scores.right += 2;
    
    if (winners.accesses === 'left') scores.left += 1;
    else if (winners.accesses === 'right') scores.right += 1;
    
    if (winners.steps === 'left') scores.left += 1;
    else if (winners.steps === 'right') scores.right += 1;
    
    if (scores.left > scores.right) return 'left';
    if (scores.right > scores.left) return 'right';
    return 'tie';
  }, [winners]);

  const getMetricClass = (metric) => {
    const winner = winners[metric];
    if (winner === 'tie') return '';
    return winner;
  };

  const formatNumber = (num) => {
    return num.toLocaleString();
  };

  return (
    <div className="comparison-metrics">
      {/* Header */}
      <div className="metrics-header">
        <h3>⚡ Performance Comparison</h3>
        {overallWinner !== 'tie' && (
          <div className={`overall-winner ${overallWinner}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
            <span>
              {overallWinner === 'left' ? leftTitle : rightTitle} performs better overall
            </span>
          </div>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        {/* Header Row */}
        <div className="metrics-row metrics-row-header">
          <div className="metric-cell metric-label-header">Metric</div>
          <div className="metric-cell algorithm-header left-header">
            {leftTitle}
          </div>
          <div className="metric-cell algorithm-header right-header">
            {rightTitle}
          </div>
        </div>

        {/* Comparisons */}
        <div className="metrics-row">
          <div className="metric-cell metric-label">
            <span className="metric-icon">🔍</span>
            <span>Comparisons</span>
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('comparisons') === 'left' ? 'winner' : ''}`}>
            {formatNumber(leftStats.comparisons)}
            {winners.comparisons === 'left' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('comparisons') === 'right' ? 'winner' : ''}`}>
            {formatNumber(rightStats.comparisons)}
            {winners.comparisons === 'right' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
        </div>

        {/* Swaps */}
        <div className="metrics-row">
          <div className="metric-cell metric-label">
            <span className="metric-icon">🔄</span>
            <span>Swaps</span>
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('swaps') === 'left' ? 'winner' : ''}`}>
            {formatNumber(leftStats.swaps)}
            {winners.swaps === 'left' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('swaps') === 'right' ? 'winner' : ''}`}>
            {formatNumber(rightStats.swaps)}
            {winners.swaps === 'right' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
        </div>

        {/* Array Accesses */}
        <div className="metrics-row">
          <div className="metric-cell metric-label">
            <span className="metric-icon">📊</span>
            <span>Array Accesses</span>
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('accesses') === 'left' ? 'winner' : ''}`}>
            {formatNumber(leftStats.arrayAccesses)}
            {winners.accesses === 'left' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('accesses') === 'right' ? 'winner' : ''}`}>
            {formatNumber(rightStats.arrayAccesses)}
            {winners.accesses === 'right' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
        </div>

        {/* Total Steps */}
        <div className="metrics-row">
          <div className="metric-cell metric-label">
            <span className="metric-icon">👣</span>
            <span>Total Steps</span>
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('steps') === 'left' ? 'winner' : ''}`}>
            {formatNumber(leftTrace.length)}
            {winners.steps === 'left' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
          <div className={`metric-cell metric-value ${getMetricClass('steps') === 'right' ? 'winner' : ''}`}>
            {formatNumber(rightTrace.length)}
            {winners.steps === 'right' && (
              <span className="winner-badge">✓</span>
            )}
          </div>
        </div>

        {/* Complexity Divider */}
        <div className="metrics-divider">
          <span>Complexity Analysis</span>
        </div>

        {/* Time Complexity */}
        <div className="metrics-row complexity-row">
          <div className="metric-cell metric-label">
            <span className="metric-icon">⏱️</span>
            <span>Time Complexity</span>
          </div>
          <div className="metric-cell metric-value complexity">
            <code>{leftComplexity?.time || 'N/A'}</code>
          </div>
          <div className="metric-cell metric-value complexity">
            <code>{rightComplexity?.time || 'N/A'}</code>
          </div>
        </div>

        {/* Space Complexity */}
        <div className="metrics-row complexity-row">
          <div className="metric-cell metric-label">
            <span className="metric-icon">💾</span>
            <span>Space Complexity</span>
          </div>
          <div className="metric-cell metric-value complexity">
            <code>{leftComplexity?.space || 'N/A'}</code>
          </div>
          <div className="metric-cell metric-value complexity">
            <code>{rightComplexity?.space || 'N/A'}</code>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="performance-summary">
        <div className="summary-item">
          <span className="summary-label">Efficiency Ratio:</span>
          <span className="summary-value">
            {rightStats.comparisons > 0 
              ? ((leftStats.comparisons / rightStats.comparisons) * 100).toFixed(1) + '%'
              : 'N/A'}
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Speed Difference:</span>
          <span className="summary-value">
            {Math.abs(leftTrace.length - rightTrace.length)} steps
          </span>
        </div>
      </div>
    </div>
  );
}
