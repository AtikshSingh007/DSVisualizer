import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useContext, useEffect } from 'react';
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
import GlobalSearch from './components/GlobalSearch';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';

function AppContent() {
  const [isShortcutsGuideOpen, setIsShortcutsGuideOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { toggleTheme } = useContext(ThemeContext);

  // Listen for custom event to open global search
  useEffect(() => {
    const handleOpenSearch = () => setIsSearchOpen(true);
    window.addEventListener('openGlobalSearch', handleOpenSearch);
    return () => window.removeEventListener('openGlobalSearch', handleOpenSearch);
  }, []);

  // Register global keyboard shortcuts
  useKeyboardShortcuts({
    '?': () => setIsShortcutsGuideOpen(true),
    't': () => toggleTheme(),
    '/': () => {
      // Open global search modal
      setIsSearchOpen(true);
    },
    'Escape': () => {
      // Close any open modals
      setIsShortcutsGuideOpen(false);
      setIsSearchOpen(false);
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
      <GlobalSearch 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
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
