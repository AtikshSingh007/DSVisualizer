import { Link } from 'react-router-dom';
import { algorithmIndex } from '../utils/searchIndex';

export default function TagCloud() {
  // Select 15 popular algorithms with popularity scores (1-5)
  const popularAlgorithms = [
    { name: 'Breadth-First Search', category: 'Graph', popularity: 5, link: '/graph' },
    { name: 'Depth-First Search', category: 'Graph', popularity: 5, link: '/graph' },
    { name: "Dijkstra's Algorithm", category: 'Graph', popularity: 5, link: '/graph' },
    { name: 'Merge Sort', category: 'Sorting', popularity: 4, link: '/sorting' },
    { name: 'Quick Sort', category: 'Sorting', popularity: 4, link: '/sorting' },
    { name: 'Heap Sort', category: 'Sorting', popularity: 3, link: '/sorting' },
    { name: 'BST Insert', category: 'Tree', popularity: 5, link: '/tree' },
    { name: 'AVL Insert', category: 'Tree', popularity: 4, link: '/tree' },
    { name: 'Reverse Linked List', category: 'Linked List', popularity: 4, link: '/linked-list' },
    { name: 'Detect Cycle', category: 'Linked List', popularity: 4, link: '/linked-list' },
    { name: 'Stack Operations', category: 'Stack & Queue', popularity: 3, link: '/stack-queue' },
    { name: 'Queue Operations', category: 'Stack & Queue', popularity: 3, link: '/stack-queue' },
    { name: 'Minimizing Coins', category: 'DP', popularity: 5, link: '/dp' },
    { name: 'Edit Distance', category: 'DP', popularity: 4, link: '/dp' },
    { name: 'Book Shop', category: 'DP', popularity: 5, link: '/dp' },
  ];

  // Map popularity to font size (1-5 -> 0.9rem-1.8rem)
  const getFontSize = (popularity) => {
    const sizes = {
      1: '0.9rem',
      2: '1.1rem',
      3: '1.3rem',
      4: '1.5rem',
      5: '1.8rem',
    };
    return sizes[popularity] || '1.2rem';
  };

  // Map category to color
  const getCategoryColor = (category) => {
    const colors = {
      'Graph': 'var(--accent)',
      'Sorting': 'var(--success)',
      'Tree': '#9b59b6',
      'Linked List': '#e74c3c',
      'Stack & Queue': '#f39c12',
      'DP': 'var(--accent2)',
    };
    return colors[category] || 'var(--accent)';
  };

  // Shuffle array for more natural tag cloud appearance
  const shuffled = [...popularAlgorithms].sort(() => Math.random() - 0.5);

  return (
    <div className="tag-cloud-container">
      <h3 className="tag-cloud-title">🏷️ Popular Algorithms</h3>
      <div className="tag-cloud">
        {shuffled.map((algo, index) => (
          <Link
            key={index}
            to={algo.link}
            className="tag-cloud-item"
            style={{
              fontSize: getFontSize(algo.popularity),
              '--tag-color': getCategoryColor(algo.category),
              animationDelay: `${index * 50}ms`,
            }}
            title={`${algo.name} - ${algo.category}`}
          >
            {algo.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
