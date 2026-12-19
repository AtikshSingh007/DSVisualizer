import { useEffect, useRef, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import './ComplexityGraph.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

/**
 * ComplexityGraph Component
 * 
 * Displays a real-time graph showing:
 * - Actual operations performed by the algorithm
 * - Theoretical complexity curve (e.g., O(n²), O(n log n))
 * 
 * @param {Object} props
 * @param {Array<number>} props.actualData - Array of operation counts at each step
 * @param {string} props.complexity - Big-O notation (e.g., 'O(n²)', 'O(n log n)')
 * @param {number} props.inputSize - Size of input (n)
 * @param {string} props.algorithmName - Name of the algorithm
 * @param {boolean} props.showTheoretical - Whether to show theoretical curve
 */
function ComplexityGraph({ 
  actualData = [], 
  complexity = 'O(n²)', 
  inputSize = 10,
  algorithmName = 'Algorithm',
  showTheoretical = true 
}) {
  const chartRef = useRef(null);

  // Generate theoretical complexity data based on Big-O notation
  const theoreticalData = useMemo(() => {
    if (!showTheoretical || actualData.length === 0) return [];
    
    const n = inputSize;
    const steps = actualData.length;
    const data = [];

    // Calculate theoretical values based on complexity
    for (let i = 0; i <= steps; i++) {
      const progress = i / steps; // 0 to 1
      const currentN = Math.max(1, Math.floor(n * progress)); // Gradually increase n
      
      let value;
      switch (complexity.toLowerCase().replace(/\s/g, '')) {
        case 'o(1)':
          value = 1;
          break;
        case 'o(logn)':
          value = Math.log2(currentN + 1);
          break;
        case 'o(n)':
          value = currentN;
          break;
        case 'o(nlogn)':
          value = currentN * Math.log2(currentN + 1);
          break;
        case 'o(n²)':
        case 'o(n^2)':
          value = currentN * currentN;
          break;
        case 'o(n³)':
        case 'o(n^3)':
          value = currentN * currentN * currentN;
          break;
        case 'o(2^n)':
          value = Math.pow(2, Math.min(currentN, 20)); // Cap at 2^20 to prevent overflow
          break;
        default:
          value = currentN * currentN; // Default to O(n²)
      }
      
      data.push(value);
    }

    // Scale theoretical data to match actual data range for better visualization
    if (data.length > 0 && actualData.length > 0) {
      const maxActual = Math.max(...actualData);
      const maxTheoretical = Math.max(...data);
      if (maxTheoretical > 0) {
        const scale = maxActual / maxTheoretical;
        return data.map(v => v * scale);
      }
    }

    return data;
  }, [actualData, complexity, inputSize, showTheoretical]);

  // Chart data configuration
  const chartData = useMemo(() => {
    const labels = actualData.map((_, i) => i.toString());
    
    const datasets = [
      {
        label: 'Actual Operations',
        data: actualData,
        borderColor: 'rgba(124, 58, 237, 1)',
        backgroundColor: 'rgba(124, 58, 237, 0.1)',
        borderWidth: 2,
        pointRadius: actualData.length < 50 ? 3 : 0,
        pointHoverRadius: 5,
        tension: 0.1,
        fill: true
      }
    ];

    if (showTheoretical && theoreticalData.length > 0) {
      datasets.push({
        label: `Theoretical ${complexity}`,
        data: theoreticalData,
        borderColor: 'rgba(236, 72, 153, 1)',
        backgroundColor: 'rgba(236, 72, 153, 0.05)',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0,
        pointHoverRadius: 5,
        tension: 0.3,
        fill: false
      });
    }

    return {
      labels,
      datasets
    };
  }, [actualData, theoreticalData, complexity, showTheoretical]);

  // Chart options
  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: 'var(--text-primary)',
          usePointStyle: true,
          padding: 15,
          font: {
            size: 12,
            family: "'Inter', sans-serif"
          }
        }
      },
      title: {
        display: true,
        text: `${algorithmName} - Operations Over Time`,
        color: 'var(--text-primary)',
        font: {
          size: 14,
          weight: '600',
          family: "'Inter', sans-serif"
        },
        padding: {
          top: 10,
          bottom: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(10, 10, 18, 0.9)',
        titleColor: 'var(--text-primary)',
        bodyColor: 'var(--text-secondary)',
        borderColor: 'var(--border-color)',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += Math.round(context.parsed.y) + ' ops';
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Step Number',
          color: 'var(--text-secondary)',
          font: {
            size: 11,
            family: "'Inter', sans-serif"
          }
        },
        ticks: {
          color: 'var(--text-secondary)',
          maxTicksLimit: 10,
          font: {
            size: 10
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false
        }
      },
      y: {
        title: {
          display: true,
          text: 'Operations Count',
          color: 'var(--text-secondary)',
          font: {
            size: 11,
            family: "'Inter', sans-serif"
          }
        },
        ticks: {
          color: 'var(--text-secondary)',
          font: {
            size: 10
          },
          callback: function(value) {
            // Format large numbers
            if (value >= 1000) {
              return (value / 1000).toFixed(1) + 'k';
            }
            return value;
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false
        },
        beginAtZero: true
      }
    },
    animation: {
      duration: 300
    }
  }), [algorithmName]);

  // Update chart on data change
  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.update('none'); // Update without animation for performance
    }
  }, [actualData]);

  return (
    <div className="complexity-graph">
      <div className="complexity-graph-container">
        <Line ref={chartRef} data={chartData} options={options} />
      </div>
      
      <div className="complexity-graph-stats">
        <div className="stat-item">
          <span className="stat-label">Total Operations:</span>
          <span className="stat-value">{actualData[actualData.length - 1] || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Input Size (n):</span>
          <span className="stat-value">{inputSize}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Complexity:</span>
          <span className="stat-value complexity-badge">{complexity}</span>
        </div>
      </div>
    </div>
  );
}

export default ComplexityGraph;
