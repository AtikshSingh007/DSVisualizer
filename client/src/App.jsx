import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useContext } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DPPage from './pages/DPPage';
import GraphPage from './pages/GraphPage';
import TreePage from './pages/TreePage';
import SortingPage from './pages/SortingPage';
import StackQueuePage from './pages/StackQueuePage';
import LinkedListPage from './pages/LinkedListPage';
import ComparisonPage from './pages/ComparisonPage';
import { ChallengeProvider } from './context/ChallengeContext';
import { ThemeContext } from './context/ThemeContext';
import ShortcutsGuide from './components/ShortcutsGuide';
import ShortcutHint from './components/ShortcutHint';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';

function AppContent() {
  const [isShortcutsGuideOpen, setIsShortcutsGuideOpen] = useState(false);
  const { toggleTheme } = useContext(ThemeContext);

  // Register global keyboard shortcuts
  useKeyboardShortcuts({
    '?': () => setIsShortcutsGuideOpen(true),
    't': () => toggleTheme(),
    '/': () => {
      // Focus search bar if it exists
      const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search"]');
      if (searchInput) {
        searchInput.focus();
      }
    },
    'Escape': () => {
      // Close any open modals
      setIsShortcutsGuideOpen(false);
    }
  });

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dp" element={<DPPage />} />
        <Route path="/graph" element={<GraphPage />} />
        <Route path="/tree" element={<TreePage />} />
        <Route path="/sorting" element={<SortingPage />} />
        <Route path="/stack-queue" element={<StackQueuePage />} />
        <Route path="/linked-list" element={<LinkedListPage />} />
        <Route path="/compare" element={<ComparisonPage />} />
      </Routes>
      
      {/* Global components */}
      <ShortcutsGuide 
        isOpen={isShortcutsGuideOpen} 
        onClose={() => setIsShortcutsGuideOpen(false)} 
      />
      <ShortcutHint />
    </>
  );
}

export default function App() {
  return (
    <ChallengeProvider>
      <Router basename="/DSVisualizer">
        <AppContent />
      </Router>
    </ChallengeProvider>
  );
}
