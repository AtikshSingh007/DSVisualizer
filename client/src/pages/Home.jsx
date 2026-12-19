import { Link } from 'react-router-dom';
import StatsCounter from '../components/StatsCounter';
import SearchBar from '../components/SearchBar';
import TagCloud from '../components/TagCloud';
import VisualizerCard from '../components/VisualizerCard';
import { 
  DPPreview, 
  GraphPreview, 
  TreePreview, 
  SortingPreview, 
  StackQueuePreview, 
  LinkedListPreview 
} from '../components/MiniPreviews';

export default function Home() {
  const visualizers = [
    {
      icon: '📊',
      title: 'DP Visualizer',
      description: 'Visualize dynamic programming arrays, state transitions, and dependencies. Includes 10 CSES DP problems.',
      link: '/dp',
      status: 'available',
      algorithmCount: 10,
      difficulties: { easy: 3, medium: 5, hard: 2 },
      userProgress: 0,
      PreviewComponent: DPPreview,
    },
    {
      icon: '📈',
      title: 'Graph Visualizer',
      description: 'BFS, DFS, Dijkstra, topological sort, and cycle detection with step-by-step animations.',
      link: '/graph',
      status: 'available',
      algorithmCount: 8,
      difficulties: { easy: 2, medium: 4, hard: 2 },
      userProgress: 0,
      PreviewComponent: GraphPreview,
    },
    {
      icon: '🌳',
      title: 'Tree Visualizer',
      description: 'Binary trees, BST, AVL, Red-Black trees with insert, delete, and traversal animations.',
      link: '/tree',
      status: 'available',
      algorithmCount: 6,
      difficulties: { easy: 2, medium: 3, hard: 1 },
      userProgress: 0,
      PreviewComponent: TreePreview,
    },
    {
      icon: '🔄',
      title: 'Sorting Visualizer',
      description: 'Merge sort, quick sort, heap sort, and more with real-time array animations.',
      link: '/sorting',
      status: 'available',
      algorithmCount: 7,
      difficulties: { easy: 3, medium: 3, hard: 1 },
      userProgress: 0,
      PreviewComponent: SortingPreview,
    },
    {
      icon: '📚',
      title: 'Stack & Queue',
      description: 'Stack, queue, deque, and priority queue operations with animated visualizations.',
      link: '/stack-queue',
      status: 'available',
      algorithmCount: 5,
      difficulties: { easy: 3, medium: 2, hard: 0 },
      userProgress: 0,
      PreviewComponent: StackQueuePreview,
    },
    {
      icon: '🔗',
      title: 'Linked List',
      description: 'Singly, doubly, and circular linked lists with pointer manipulation animations.',
      link: '/linked-list',
      status: 'available',
      algorithmCount: 6,
      difficulties: { easy: 2, medium: 3, hard: 1 },
      userProgress: 0,
      PreviewComponent: LinkedListPreview,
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
          <VisualizerCard key={viz.title} visualizer={viz} index={i} />
        ))}
      </div>
    </div>
  );
}
