/**
 * Global Search Modal Component
 * Triggered by "/" key, provides fuzzy search across all algorithms
 */

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { smartSearch, getPopularAlgorithms } from '../utils/fuzzySearch';
import './GlobalSearch.css';

function GlobalSearch({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState([]);
  const [popularAlgorithms, setPopularAlgorithms] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Load recent searches from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('recentSearches');
    if (stored) {
      try {
        setRecentSearches(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse recent searches:', e);
      }
    }
    
    // Load popular algorithms
    setPopularAlgorithms(getPopularAlgorithms(8));
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Perform search when query changes
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      setShowSuggestions(false);
      return;
    }

    // Use smart search with typo correction
    const searchResults = smartSearch(query);
    setResults(searchResults);
    setSelectedIndex(0);
    setShowSuggestions(query.length >= 2 && searchResults.length > 0);
  }, [query]);

  // Save search to recent searches
  const saveRecentSearch = (algorithm) => {
    const recent = recentSearches.filter(item => item.id !== algorithm.id);
    recent.unshift(algorithm);
    const limited = recent.slice(0, 5); // Keep only last 5
    setRecentSearches(limited);
    localStorage.setItem('recentSearches', JSON.stringify(limited));
  };

  // Clear recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  // Handle algorithm selection
  const selectAlgorithm = (algorithm) => {
    saveRecentSearch(algorithm);
    navigate(algorithm.path);
    onClose();
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!results.length && !recentSearches.length && !popularAlgorithms.length) return;

    const displayList = query.trim() === '' 
      ? (recentSearches.length > 0 ? recentSearches : popularAlgorithms)
      : results;
    const maxIndex = displayList.length - 1;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev < maxIndex ? prev + 1 : 0));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : maxIndex));
        break;
      case 'Enter':
        e.preventDefault();
        if (displayList.length > 0) {
          const selected = query.trim() === '' 
            ? displayList[selectedIndex]
            : displayList[selectedIndex].algorithm;
          selectAlgorithm(selected);
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
      default:
        break;
    }
  };

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('global-search-modal')) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="global-search-modal" 
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-title"
    >
      <div className="global-search-container">
        <div className="search-header">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path 
              d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search algorithms (e.g., BFS, Quick Sort, Dijkstra...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Search algorithms"
            aria-autocomplete="list"
            aria-controls="search-results"
          />
          {query && (
            <button 
              className="clear-button" 
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path 
                  d="M12 4L4 12M4 4l8 8" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
          <kbd className="escape-hint">ESC</kbd>
        </div>

        {/* Search Results */}
        {query.trim() !== '' && results.length > 0 && (
          <div 
            className="search-results" 
            id="search-results"
            role="listbox"
            aria-label="Search results"
          >
            {results.map((result, index) => (
              <div
                key={result.algorithm.id}
                className={`result-item ${index === selectedIndex ? 'selected' : ''}`}
                onClick={() => selectAlgorithm(result.algorithm)}
                onMouseEnter={() => setSelectedIndex(index)}
                role="option"
                aria-selected={index === selectedIndex}
              >
                <div className="result-icon">
                  {getCategoryIcon(result.algorithm.category)}
                </div>
                <div className="result-content">
                  <div className="result-header">
                    <span className="result-name">{result.algorithm.name}</span>
                    <span className={`difficulty-badge ${result.algorithm.difficulty}`}>
                      {result.algorithm.difficulty}
                    </span>
                  </div>
                  <div className="result-meta">
                    <span className="category-tag">{formatCategory(result.algorithm.category)}</span>
                    <span className="complexity-tag">{result.algorithm.complexity.time}</span>
                  </div>
                </div>
                <svg className="chevron-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path 
                    d="M6 4l4 4-4 4" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {query.trim() !== '' && results.length === 0 && (
          <div className="no-results">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
              <path 
                d="M24 16v8m0 4v.01" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
            </svg>
            <p className="no-results-text">No algorithms found</p>
            <p className="no-results-hint">Try searching for "BFS", "Quick Sort", or "Dijkstra"</p>
          </div>
        )}

        {/* Recent Searches */}
        {query.trim() === '' && recentSearches.length > 0 && (
          <div className="recent-searches">
            <div className="recent-header">
              <h3>Recent Searches</h3>
              <button 
                className="clear-recent-button" 
                onClick={clearRecentSearches}
                aria-label="Clear recent searches"
              >
                Clear
              </button>
            </div>
            <div className="search-results" role="list">
              {recentSearches.map((algorithm, index) => (
                <div
                  key={algorithm.id}
                  className={`result-item ${index === selectedIndex ? 'selected' : ''}`}
                  onClick={() => selectAlgorithm(algorithm)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  role="listitem"
                >
                  <div className="result-icon">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path 
                        d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zM8 9V5m0 8v-2" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="result-content">
                    <div className="result-header">
                      <span className="result-name">{algorithm.name}</span>
                      <span className={`difficulty-badge ${algorithm.difficulty}`}>
                        {algorithm.difficulty}
                      </span>
                    </div>
                    <div className="result-meta">
                      <span className="category-tag">{formatCategory(algorithm.category)}</span>
                    </div>
                  </div>
                  <svg className="chevron-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path 
                      d="M6 4l4 4-4 4" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {query.trim() === '' && recentSearches.length === 0 && popularAlgorithms.length > 0 && (
          <div className="popular-algorithms">
            <div className="popular-header">
              <h3>Popular Algorithms</h3>
            </div>
            <div className="search-results" role="list">
              {popularAlgorithms.map((algorithm, index) => (
                <div
                  key={algorithm.id}
                  className={`result-item ${index === selectedIndex ? 'selected' : ''}`}
                  onClick={() => selectAlgorithm(algorithm)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  role="listitem"
                >
                  <div className="result-icon">
                    {getCategoryIcon(algorithm.category)}
                  </div>
                  <div className="result-content">
                    <div className="result-header">
                      <span className="result-name">{algorithm.name}</span>
                      <span className={`difficulty-badge ${algorithm.difficulty}`}>
                        {algorithm.difficulty}
                      </span>
                    </div>
                    <div className="result-meta">
                      <span className="category-tag">{formatCategory(algorithm.category)}</span>
                      <span className="complexity-tag">{algorithm.complexity.time}</span>
                    </div>
                  </div>
                  <svg className="chevron-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path 
                      d="M6 4l4 4-4 4" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State (no popular algorithms) */}
        {query.trim() === '' && recentSearches.length === 0 && popularAlgorithms.length === 0 && (
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <circle cx="28" cy="28" r="20" stroke="currentColor" strokeWidth="3" opacity="0.3"/>
              <path d="M42 42l14 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            </svg>
            <p className="empty-state-text">Start typing to search algorithms</p>
            <p className="empty-state-hint">Try "sorting", "graph", "tree", or any algorithm name</p>
          </div>
        )}

        {/* Search Tips */}
        <div className="search-footer">
          <div className="search-tips">
            <span className="tip">
              <kbd>↑</kbd><kbd>↓</kbd> Navigate
            </span>
            <span className="tip">
              <kbd>↵</kbd> Select
            </span>
            <span className="tip">
              <kbd>ESC</kbd> Close
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to get category icon
function getCategoryIcon(category) {
  const icons = {
    'sorting': '🔄',
    'graph': '🕸️',
    'trees': '🌳',
    'linked-list': '🔗',
    'stack-queue': '📚',
    'dynamic-programming': '📊'
  };
  return icons[category] || '🎯';
}

// Helper function to format category
function formatCategory(category) {
  const names = {
    'sorting': 'Sorting',
    'graph': 'Graph',
    'trees': 'Trees',
    'linked-list': 'Linked List',
    'stack-queue': 'Stack & Queue',
    'dynamic-programming': 'Dynamic Programming'
  };
  return names[category] || category;
}

export default GlobalSearch;
