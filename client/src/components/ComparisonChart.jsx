import { Link } from 'react-router-dom';

export default function ComparisonChart({ algorithms }) {
  // Sample complexity data for demonstration
  const complexityData = {
    'Bubble Sort': {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
      color: 'var(--accent-secondary)',
      barHeight: 90
    },
    'Quick Sort': {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
      space: 'O(log n)',
      color: 'var(--accent-primary)',
      barHeight: 45
    },
    'Merge Sort': {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
      color: 'var(--accent-tertiary)',
      barHeight: 45
    }
  };

  const selectedAlgorithms = algorithms || ['Bubble Sort', 'Quick Sort'];

  return (
    <div className="comparison-chart">
      <div className="comparison-visual">
        <div className="chart-y-axis">
          <span>Complexity</span>
        </div>
        <div className="chart-bars">
          {selectedAlgorithms.map((alg, index) => {
            const data = complexityData[alg];
            return (
              <div key={index} className="chart-bar-container">
                <div 
                  className="chart-bar"
                  style={{ 
                    height: `${data.barHeight}%`,
                    background: data.color,
                    animationDelay: `${index * 150}ms`
                  }}
                >
                  <span className="bar-value">{data.average}</span>
                </div>
                <span className="bar-label">{alg}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="comparison-details">
        {selectedAlgorithms.map((alg, index) => {
          const data = complexityData[alg];
          return (
            <div key={index} className="algorithm-detail">
              <div 
                className="detail-color-bar" 
                style={{ background: data.color }}
              />
              <div className="detail-content">
                <h4>{alg}</h4>
                <div className="detail-metrics">
                  <div className="metric">
                    <span className="metric-label">Best:</span>
                    <span className="metric-value">{data.best}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Average:</span>
                    <span className="metric-value">{data.average}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Worst:</span>
                    <span className="metric-value">{data.worst}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Space:</span>
                    <span className="metric-value">{data.space}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="comparison-cta">
        <p>Compare algorithms side-by-side with synchronized playback</p>
        <Link to="/sorting" className="btn btn-primary">
          Try Comparison Mode →
        </Link>
      </div>
    </div>
  );
}
