import { useEffect, useRef } from 'react';
import './ComplexityModal.css';

/**
 * ComplexityModal Component
 * 
 * Educational modal explaining different time complexity types with:
 * - Description of the complexity
 * - Visual curve representation
 * - Real-world examples
 * - Common algorithms with this complexity
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is visible
 * @param {Function} props.onClose - Close handler
 * @param {string} props.complexity - Big-O notation to explain
 */
function ComplexityModal({ isOpen, onClose, complexity = 'O(n)' }) {
  const modalRef = useRef(null);

  // Get complexity explanation data
  const getComplexityData = (comp) => {
    const normalized = comp.toLowerCase().replace(/\s/g, '');
    
    const complexityMap = {
      'o(1)': {
        title: 'Constant Time - O(1)',
        emoji: '⚡',
        category: 'excellent',
        description: 'The algorithm takes the same amount of time regardless of input size. Operations execute in a fixed number of steps.',
        growth: 'No growth - always constant',
        examples: [
          'Accessing an array element by index',
          'Inserting at the beginning of a linked list',
          'Push/pop operations on a stack',
          'Hash table lookup (average case)'
        ],
        algorithms: ['Array Access', 'Stack Push/Pop', 'Hash Table Get/Set'],
        visualization: generateCurve('constant'),
        performance: 'Excellent - Best possible complexity'
      },
      'o(logn)': {
        title: 'Logarithmic Time - O(log n)',
        emoji: '🚀',
        category: 'excellent',
        description: 'The algorithm divides the problem in half at each step. Very efficient for large inputs.',
        growth: 'Grows very slowly - logarithmically',
        examples: [
          'Binary search in a sorted array',
          'Finding an element in a balanced binary search tree',
          'Some divide-and-conquer algorithms'
        ],
        algorithms: ['Binary Search', 'BST Search', 'Heap Insert/Delete'],
        visualization: generateCurve('logarithmic'),
        performance: 'Excellent - Scales very well'
      },
      'o(n)': {
        title: 'Linear Time - O(n)',
        emoji: '✓',
        category: 'good',
        description: 'The algorithm processes each element once. Time grows proportionally with input size.',
        growth: 'Grows linearly with input',
        examples: [
          'Finding the maximum element in an array',
          'Traversing a linked list',
          'Simple search through an unsorted array',
          'Calculating the sum of array elements'
        ],
        algorithms: ['Linear Search', 'Array Traversal', 'Finding Min/Max'],
        visualization: generateCurve('linear'),
        performance: 'Good - Acceptable for most use cases'
      },
      'o(nlogn)': {
        title: 'Linearithmic Time - O(n log n)',
        emoji: '⚡',
        category: 'good',
        description: 'Common in efficient sorting algorithms. The algorithm divides the problem but must process all elements.',
        growth: 'Grows slightly faster than linear',
        examples: [
          'Efficient sorting algorithms',
          'Divide-and-conquer algorithms that process all elements',
          'Building certain data structures'
        ],
        algorithms: ['Merge Sort', 'Quick Sort (average)', 'Heap Sort'],
        visualization: generateCurve('nlogn'),
        performance: 'Good - Standard for efficient sorting'
      },
      'o(n²)': {
        title: 'Quadratic Time - O(n²)',
        emoji: '⚠️',
        category: 'moderate',
        description: 'The algorithm uses nested loops. For each element, it processes all n elements again.',
        growth: 'Grows quadratically - doubles when input doubles',
        examples: [
          'Nested loops iterating over the same array',
          'Comparing all pairs of elements',
          'Simple sorting algorithms'
        ],
        algorithms: ['Bubble Sort', 'Selection Sort', 'Insertion Sort'],
        visualization: generateCurve('quadratic'),
        performance: 'Moderate - Acceptable for small inputs only'
      },
      'o(n^2)': {
        title: 'Quadratic Time - O(n²)',
        emoji: '⚠️',
        category: 'moderate',
        description: 'The algorithm uses nested loops. For each element, it processes all n elements again.',
        growth: 'Grows quadratically - doubles when input doubles',
        examples: [
          'Nested loops iterating over the same array',
          'Comparing all pairs of elements',
          'Simple sorting algorithms'
        ],
        algorithms: ['Bubble Sort', 'Selection Sort', 'Insertion Sort'],
        visualization: generateCurve('quadratic'),
        performance: 'Moderate - Acceptable for small inputs only'
      },
      'o(n³)': {
        title: 'Cubic Time - O(n³)',
        emoji: '🐌',
        category: 'poor',
        description: 'The algorithm uses three nested loops. Very slow for anything but tiny inputs.',
        growth: 'Grows cubically - extremely fast growth',
        examples: [
          'Triple nested loops',
          'Certain matrix operations',
          'Some naive graph algorithms'
        ],
        algorithms: ['Matrix Multiplication (naive)', 'Floyd-Warshall Algorithm'],
        visualization: generateCurve('cubic'),
        performance: 'Poor - Only practical for very small inputs'
      },
      'o(n^3)': {
        title: 'Cubic Time - O(n³)',
        emoji: '🐌',
        category: 'poor',
        description: 'The algorithm uses three nested loops. Very slow for anything but tiny inputs.',
        growth: 'Grows cubically - extremely fast growth',
        examples: [
          'Triple nested loops',
          'Certain matrix operations',
          'Some naive graph algorithms'
        ],
        algorithms: ['Matrix Multiplication (naive)', 'Floyd-Warshall Algorithm'],
        visualization: generateCurve('cubic'),
        performance: 'Poor - Only practical for very small inputs'
      },
      'o(2^n)': {
        title: 'Exponential Time - O(2^n)',
        emoji: '🐌',
        category: 'poor',
        description: 'The algorithm doubles in time with each additional input element. Impractical for most real-world use.',
        growth: 'Exponential growth - extremely rapid',
        examples: [
          'Recursive Fibonacci (naive)',
          'Generating all subsets of a set',
          'Brute-force combinatorial problems'
        ],
        algorithms: ['Naive Fibonacci', 'Tower of Hanoi', 'Subset Generation'],
        visualization: generateCurve('exponential'),
        performance: 'Poor - Only works for very small inputs (n < 20)'
      }
    };
    
    return complexityMap[normalized] || complexityMap['o(n)'];
  };

  const data = getComplexityData(complexity);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Close on outside click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="complexity-modal-backdrop" 
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="complexity-modal-title"
    >
      <div className="complexity-modal" ref={modalRef}>
        {/* Header */}
        <div className="complexity-modal-header">
          <div className="complexity-modal-title-wrapper">
            <span className="complexity-modal-emoji">{data.emoji}</span>
            <h2 id="complexity-modal-title" className="complexity-modal-title">
              {data.title}
            </h2>
          </div>
          <button 
            className="complexity-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="complexity-modal-content">
          {/* Description */}
          <section className="complexity-section">
            <h3>What does this mean?</h3>
            <p className="complexity-description">{data.description}</p>
          </section>

          {/* Visual Curve */}
          <section className="complexity-section">
            <h3>Growth Pattern</h3>
            <div className="complexity-visualization">
              <svg viewBox="0 0 300 200" className="complexity-curve-svg">
                {/* Grid lines */}
                <line x1="30" y1="10" x2="30" y2="170" stroke="var(--border-color)" strokeWidth="2" />
                <line x1="30" y1="170" x2="290" y2="170" stroke="var(--border-color)" strokeWidth="2" />
                
                {/* Axis labels */}
                <text x="160" y="195" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
                  Input Size (n)
                </text>
                <text x="15" y="90" fill="var(--text-secondary)" fontSize="12" textAnchor="middle" transform="rotate(-90 15 90)">
                  Time
                </text>
                
                {/* Curve */}
                <path 
                  d={data.visualization} 
                  fill="none" 
                  stroke={`var(--complexity-${data.category})`}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <p className="complexity-growth">{data.growth}</p>
            </div>
          </section>

          {/* Examples */}
          <section className="complexity-section">
            <h3>Real-World Examples</h3>
            <ul className="complexity-examples">
              {data.examples.map((example, index) => (
                <li key={index}>{example}</li>
              ))}
            </ul>
          </section>

          {/* Common Algorithms */}
          <section className="complexity-section">
            <h3>Common Algorithms</h3>
            <div className="complexity-algorithms">
              {data.algorithms.map((algo, index) => (
                <span key={index} className="algorithm-tag">{algo}</span>
              ))}
            </div>
          </section>

          {/* Performance Rating */}
          <section className="complexity-section">
            <div className={`complexity-performance ${data.category}`}>
              <strong>Performance:</strong> {data.performance}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="complexity-modal-footer">
          <button className="complexity-modal-button" onClick={onClose}>
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Generate SVG path for complexity curve visualization
 */
function generateCurve(type) {
  const startX = 30;
  const startY = 170;
  const width = 260;
  const height = 160;
  
  const points = [];
  const steps = 50;
  
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = startX + (width * t);
    let y;
    
    switch (type) {
      case 'constant':
        y = startY - (height * 0.1);
        break;
      case 'logarithmic':
        y = startY - (height * Math.log2(t * 10 + 1) / Math.log2(11));
        break;
      case 'linear':
        y = startY - (height * t);
        break;
      case 'nlogn':
        y = startY - (height * (t * Math.log2(t * 10 + 1) / Math.log2(11)));
        break;
      case 'quadratic':
        y = startY - (height * t * t);
        break;
      case 'cubic':
        y = startY - (height * Math.min(t * t * t, 1));
        break;
      case 'exponential':
        y = startY - (height * Math.min(Math.pow(2, t * 5) / 32, 1));
        break;
      default:
        y = startY - (height * t);
    }
    
    points.push(`${x},${y}`);
  }
  
  return `M ${points.join(' L ')}`;
}

export default ComplexityModal;
