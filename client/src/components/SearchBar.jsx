import { useState, useEffect, useRef } from 'react';
import './SearchBar.css';

export default function SearchBar({ onSearchClick }) {
  // Handle click on search bar - open global search modal
  const handleSearchBarClick = () => {
    // Dispatch custom event to open global search
    window.dispatchEvent(new CustomEvent('openGlobalSearch'));
  };

  return (
    <div className="search-bar-container" onClick={handleSearchBarClick}>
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

        <div className="search-input">
          Search algorithms... (press / to focus)
        </div>

        <kbd className="search-shortcut-hint">/</kbd>
      </div>
    </div>
  );
}
