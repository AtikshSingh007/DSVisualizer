import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Fuse from 'fuse.js';
import algorithmIndex from '../utils/searchIndex';
import './SearchBar.css';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Initialize Fuse.js with fuzzy search configuration
  const fuse = useRef(
    new Fuse(algorithmIndex, {
      keys: [
        { name: 'name', weight: 2 },
        { name: 'aliases', weight: 1.5 },
        { name: 'category', weight: 1 },
        { name: 'description', weight: 0.5 },
      ],
      threshold: 0.4, // 0 = perfect match, 1 = match anything
      distance: 100,
      minMatchCharLength: 2,
      includeScore: true,
      includeMatches: true,
    })
  ).current;

  // Handle search input
  const handleSearch = (value) => {
    setQuery(value);
    setSelectedIndex(0);

    if (value.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const searchResults = fuse.search(value).slice(0, 8);
    setResults(searchResults);
    setIsOpen(searchResults.length > 0);
  };

  // Handle result selection
  const handleSelect = (item) => {
    navigate(item.link);
    setQuery('');
    setResults([]);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen || results.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % results.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
        break;
      case 'Enter':
        e.preventDefault();
        if (results[selectedIndex]) {
          handleSelect(results[selectedIndex].item);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        inputRef.current?.blur();
        break;
      default:
        break;
    }
  };

  // Global keyboard shortcut: "/" to focus search
  useEffect(() => {
    const handleGlobalKeyPress = (e) => {
      // Focus search bar when "/" is pressed (not in an input)
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleGlobalKeyPress);
    return () => document.removeEventListener('keydown', handleGlobalKeyPress);
  }, []);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !inputRef.current?.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Scroll selected item into view
  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      const selectedElement = dropdownRef.current.children[selectedIndex];
      selectedElement?.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex, isOpen]);

  // Highlight matching text
  const highlightMatch = (text, matches) => {
    if (!matches || matches.length === 0) return text;

    const indices = matches[0].indices;
    const parts = [];
    let lastIndex = 0;

    indices.forEach(([start, end]) => {
      if (start > lastIndex) {
        parts.push(
          <span key={`normal-${lastIndex}`}>{text.slice(lastIndex, start)}</span>
        );
      }
      parts.push(
        <mark key={`highlight-${start}`} className="search-highlight">
          {text.slice(start, end + 1)}
        </mark>
      );
      lastIndex = end + 1;
    });

    if (lastIndex < text.length) {
      parts.push(<span key={`normal-${lastIndex}`}>{text.slice(lastIndex)}</span>);
    }

    return parts;
  };

  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <svg
          className="search-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Search algorithms... (press / to focus)"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query.trim().length >= 2 && results.length > 0 && setIsOpen(true)}
          onKeyDown={handleKeyDown}
        />

        {query && (
          <button
            className="search-clear"
            onClick={() => {
              setQuery('');
              setResults([]);
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div ref={dropdownRef} className="search-dropdown">
          {results.map((result, index) => {
            const { item, matches } = result;
            const nameMatches = matches?.filter((m) => m.key === 'name');

            return (
              <div
                key={`${item.name}-${index}`}
                className={`search-result ${index === selectedIndex ? 'selected' : ''}`}
                onClick={() => handleSelect(item)}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <div className="result-icon">{item.icon}</div>
                <div className="result-content">
                  <div className="result-name">
                    {highlightMatch(item.name, nameMatches)}
                  </div>
                  <div className="result-description">{item.description}</div>
                </div>
                <div className={`result-category category-${item.category.toLowerCase().replace(/\s+/g, '-')}`}>
                  {item.category}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
