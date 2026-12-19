import { Link } from 'react-router-dom';
import StatsCounter from '../components/StatsCounter';
import SearchBar from '../components/SearchBar';
import TagCloud from '../components/TagCloud';

export default function Home() {
  const visualizers = [
    {
      icon: '📊',
      title: 'DP Visualizer',
      description: 'Visualize dynamic programming arrays, state transitions, and dependencies. Includes 10 CSES DP problems.',
      link: '/dp',
      status: 'available',
    },
    {
      icon: '📈',
      title: 'Graph Visualizer',
      description: 'BFS, DFS, Dijkstra, topological sort, and cycle detection with step-by-step animations.',
      link: '/graph',
      status: 'available',
    },
    {
      icon: '🌳',
      title: 'Tree Visualizer',
      description: 'Binary trees, BST, AVL, Red-Black trees with insert, delete, and traversal animations.',
      link: '/tree',
      status: 'available',
    },
    {
      icon: '🔄',
      title: 'Sorting Visualizer',
      description: 'Merge sort, quick sort, heap sort, and more with real-time array animations.',
      link: '/sorting',
      status: 'available',
    },
    {
      icon: '📚',
      title: 'Stack & Queue',
      description: 'Stack, queue, deque, and priority queue operations with animated visualizations.',
      link: '/stack-queue',
      status: 'available',
    },
    {
      icon: '🔗',
      title: 'Linked List',
      description: 'Singly, doubly, and circular linked lists with pointer manipulation animations.',
      link: '/linked-list',
      status: 'available',
    },
  ];

  const stats = [
    { icon: '🎯', value: 6, suffix: '', label: 'Visualizers' },
    { icon: '⚡', value: 35, suffix: '+', label: 'Algorithms' },
    { icon: '📊', value: 12, suffix: 'K+', label: 'Lines Visualized' },
  ];

  return (
    <div className="home-page" id="home-page">
      <div className="home-hero animate-in">
        <h1>Data Structure Visualizer</h1>
        <p>
          Understand complex algorithms through interactive, step-by-step visualizations.
          Write your own code and watch data structures come alive.
        </p>
        
        <StatsCounter stats={stats} />
        
        <SearchBar />
        
        <TagCloud />
        
        <div style={{ marginTop: '2rem' }}>
          <Link to="/dp" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem', marginRight: '1rem' }}>
            🚀 Launch DP Visualizer
          </Link>
          <Link to="/graph" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
            🔍 Launch Graph Visualizer
          </Link>
        </div>
      </div>

      <div className="home-cards">
        {visualizers.map((viz, i) => (
          <Link
            key={viz.title}
            to={viz.link}
            className="home-card animate-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="card-icon">{viz.icon}</div>
            <h3>{viz.title}</h3>
            <p>{viz.description}</p>
            <div className={`card-status ${viz.status}`}>
              {viz.status === 'available' ? '● Available' : '○ Coming Soon'}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
