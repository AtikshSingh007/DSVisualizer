import { Link } from 'react-router-dom';
import StatsCounter from '../components/StatsCounter';
import SearchBar from '../components/SearchBar';
import TagCloud from '../components/TagCloud';
import VisualizerCard from '../components/VisualizerCard';
import Carousel from '../components/Carousel';
import HorizontalScroll from '../components/HorizontalScroll';
import Steps from '../components/Steps';
import ComparisonChart from '../components/ComparisonChart';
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

  // Featured algorithms for carousel
  const featuredAlgorithms = [
    {
      icon: '⚡',
      name: 'Dijkstra\'s Algorithm',
      description: 'Find the shortest path between nodes in a weighted graph. Perfect for navigation systems, network routing, and pathfinding.',
      complexity: 'O((V + E) log V)',
      difficulty: 'Medium',
      link: '/graph?problem=dijkstra',
      preview: <GraphPreview />
    },
    {
      icon: '🚀',
      name: 'Quick Sort',
      description: 'One of the fastest sorting algorithms in practice. Uses divide-and-conquer to efficiently sort arrays.',
      complexity: 'O(n log n)',
      difficulty: 'Medium',
      link: '/sorting?problem=quick-sort',
      preview: <SortingPreview />
    },
    {
      icon: '🌳',
      name: 'AVL Tree Rotation',
      description: 'Self-balancing binary search tree with guaranteed O(log n) operations through automatic rotations.',
      complexity: 'O(log n)',
      difficulty: 'Hard',
      link: '/tree?problem=avl-rotation',
      preview: <TreePreview />
    },
    {
      icon: '💎',
      name: 'Coin Change (DP)',
      description: 'Classic dynamic programming problem. Find the minimum number of coins needed to make a target amount.',
      complexity: 'O(n × amount)',
      difficulty: 'Medium',
      link: '/dp?problem=coin-change',
      preview: <DPPreview />
    },
    {
      icon: '🔗',
      name: 'Reverse Linked List',
      description: 'Fundamental linked list operation. Learn to manipulate pointers and reverse a linked list in-place.',
      complexity: 'O(n)',
      difficulty: 'Easy',
      link: '/linked-list?problem=reverse',
      preview: <LinkedListPreview />
    },
  ];

  // Recently added visualizers
  const recentlyAdded = [
    {
      icon: '🔗',
      title: 'Linked List',
      description: 'Singly, doubly, and circular linked lists with pointer manipulation.',
      link: '/linked-list',
      badge: 'NEW',
      algorithmCount: 6,
      preview: <LinkedListPreview />
    },
    {
      icon: '📚',
      title: 'Stack & Queue',
      description: 'Stack, queue, deque operations with animated visualizations.',
      link: '/stack-queue',
      badge: 'NEW',
      algorithmCount: 5,
      preview: <StackQueuePreview />
    },
    {
      icon: '🔄',
      title: 'Sorting Visualizer',
      description: 'Merge sort, quick sort, heap sort with real-time animations.',
      link: '/sorting',
      algorithmCount: 7,
      preview: <SortingPreview />
    },
  ];

  // Quick start guide steps
  const quickStartSteps = [
    {
      number: 1,
      icon: '🎯',
      title: 'Choose Visualizer',
      description: 'Select from our collection of data structure visualizers including graphs, trees, sorting algorithms, and more.'
    },
    {
      number: 2,
      icon: '▶️',
      title: 'Run Algorithm',
      description: 'Execute the algorithm step-by-step, modify the input data, or write your own custom implementation.'
    },
    {
      number: 3,
      icon: '✨',
      title: 'Watch Magic Happen',
      description: 'See the algorithm come alive with animations, track complexity, and understand how data structures work internally.'
    }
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

      {/* Featured Algorithms Carousel */}
      <section className="featured-section" style={{ marginTop: '4rem', width: '100%', maxWidth: '1200px' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: '800', 
          textAlign: 'center', 
          marginBottom: '1.5rem',
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          🌟 Featured Algorithms
        </h2>
        <Carousel items={featuredAlgorithms} autoplay={true} interval={5000} />
      </section>

      {/* Recently Added Section */}
      <section className="recently-added-section" style={{ marginTop: '4rem', width: '100%', maxWidth: '1200px' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: '800', 
          textAlign: 'center', 
          marginBottom: '1.5rem',
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          🆕 Recently Added
        </h2>
        <HorizontalScroll items={recentlyAdded} />
      </section>

      {/* Quick Start Guide */}
      <section className="quick-start-section" style={{ marginTop: '4rem', width: '100%', maxWidth: '1200px' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: '800', 
          textAlign: 'center', 
          marginBottom: '1.5rem',
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          🚀 Get Started in 3 Steps
        </h2>
        <Steps steps={quickStartSteps} />
      </section>

      {/* Algorithm Comparison Preview */}
      <section className="comparison-preview-section" style={{ marginTop: '4rem', width: '100%', maxWidth: '1200px' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: '800', 
          textAlign: 'center', 
          marginBottom: '1.5rem',
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          ⚖️ Compare Algorithms
        </h2>
        <ComparisonChart algorithms={['Bubble Sort', 'Quick Sort']} />
      </section>

      <div className="home-cards">
        {visualizers.map((viz, i) => (
          <VisualizerCard key={viz.title} visualizer={viz} index={i} />
        ))}
      </div>
    </div>
  );
}
