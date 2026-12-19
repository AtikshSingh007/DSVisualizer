import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

export default function App() {
  return (
    <ChallengeProvider>
      <Router basename="/DSVisualizer">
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
      </Router>
    </ChallengeProvider>
  );
}
