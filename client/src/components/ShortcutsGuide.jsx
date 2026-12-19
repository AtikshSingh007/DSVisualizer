import { useEffect, useRef } from 'react';
import { getShortcutsByCategory, formatKeyDisplay } from '../utils/shortcuts';
import './ShortcutsGuide.css';

/**
 * ShortcutsGuide Component
 * 
 * Modal displaying all available keyboard shortcuts organized by category
 * - Shows shortcuts with visual key representations
 * - Triggered by ? key
 * - Glass morphism styling
 * - Categorized sections (Navigation, Playback, Actions, etc.)
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is visible
 * @param {Function} props.onClose - Close handler
 */
function ShortcutsGuide({ isOpen, onClose }) {
  const modalRef = useRef(null);
  const shortcutsByCategory = getShortcutsByCategory();

  // Handle Escape key to close modal
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="shortcuts-guide-backdrop" onClick={handleBackdropClick}>
      <div className="shortcuts-guide" ref={modalRef}>
        {/* Header */}
        <div className="shortcuts-guide-header">
          <div className="shortcuts-guide-title">
            <span className="shortcuts-guide-icon">⌨️</span>
            <h2>Keyboard Shortcuts</h2>
          </div>
          <button 
            className="shortcuts-guide-close"
            onClick={onClose}
            aria-label="Close shortcuts guide"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="shortcuts-guide-content">
          <p className="shortcuts-guide-description">
            Master these shortcuts to navigate and control visualizations efficiently.
          </p>

          {/* Shortcuts by category */}
          {Object.entries(shortcutsByCategory).map(([category, shortcuts]) => (
            <div key={category} className="shortcuts-category">
              <h3 className="shortcuts-category-title">{category}</h3>
              <div className="shortcuts-list">
                {shortcuts.map((shortcut, index) => (
                  <div key={index} className="shortcut-item">
                    <div className="shortcut-keys">
                      {renderKeys(shortcut.displayKey)}
                    </div>
                    <div className="shortcut-info">
                      <div className="shortcut-action">{shortcut.action}</div>
                      <div className="shortcut-description">{shortcut.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Additional tips */}
          <div className="shortcuts-tips">
            <h4>💡 Tips</h4>
            <ul>
              <li>Most shortcuts work globally across all pages</li>
              <li>Visualizer shortcuts only work when viewing an algorithm</li>
              <li>Shortcuts are disabled when typing in input fields</li>
              <li>Press <kbd>?</kbd> anytime to show this guide</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="shortcuts-guide-footer">
          <div className="shortcuts-guide-hint">
            Press <kbd>Esc</kbd> to close
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Render keyboard keys with proper styling
 * Handles single keys and combinations (e.g., "Ctrl + K")
 */
function renderKeys(keyString) {
  const formatted = formatKeyDisplay(keyString);
  
  // Split by + to handle combinations
  if (formatted.includes('+')) {
    const parts = formatted.split('+').map(p => p.trim());
    return (
      <div className="key-combination">
        {parts.map((part, index) => (
          <span key={index}>
            <kbd className="key">{part}</kbd>
            {index < parts.length - 1 && <span className="key-separator">+</span>}
          </span>
        ))}
      </div>
    );
  }
  
  // Single key
  return <kbd className="key">{formatted}</kbd>;
}

/**
 * KeyboardKey Component
 * Visual representation of a single keyboard key
 */
export function KeyboardKey({ children, className = '' }) {
  return (
    <kbd className={`keyboard-key ${className}`}>
      {children}
    </kbd>
  );
}

export default ShortcutsGuide;
