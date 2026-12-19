import { useState, useEffect } from 'react';
import './ShortcutHint.css';

/**
 * ShortcutHint Component
 * 
 * Displays a floating indicator showing keyboard shortcuts are available
 * - Shows "Press ? for shortcuts" message
 * - Fades out after 3 seconds
 * - Reappears on page navigation
 * 
 * @param {Object} props
 * @param {number} props.fadeDelay - Delay before fading out (ms, default: 3000)
 * @param {boolean} props.showOnMount - Whether to show on mount (default: true)
 */
function ShortcutHint({ fadeDelay = 3000, showOnMount = true }) {
  const [isVisible, setIsVisible] = useState(showOnMount);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if user has previously dismissed the hint
    const dismissed = localStorage.getItem('shortcutHintDismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
      setIsVisible(false);
      return;
    }

    if (showOnMount) {
      setIsVisible(true);
      
      // Auto-hide after delay
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, fadeDelay);

      return () => clearTimeout(timer);
    }
  }, [fadeDelay, showOnMount]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    localStorage.setItem('shortcutHintDismissed', 'true');
  };

  if (isDismissed) return null;

  return (
    <div className={`shortcut-hint ${isVisible ? 'visible' : ''}`}>
      <div className="shortcut-hint-content">
        <span className="shortcut-hint-icon">⌨️</span>
        <span className="shortcut-hint-text">
          Press <kbd>?</kbd> for keyboard shortcuts
        </span>
        <button 
          className="shortcut-hint-close"
          onClick={handleDismiss}
          aria-label="Dismiss hint"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

/**
 * Tooltip Component
 * 
 * Shows tooltip with keyboard shortcut on hover
 * 
 * @param {Object} props
 * @param {string} props.text - Tooltip text
 * @param {string} props.shortcut - Keyboard shortcut (optional)
 * @param {string} props.position - Tooltip position (top, bottom, left, right)
 * @param {React.ReactNode} props.children - Element to attach tooltip to
 */
export function TooltipWithShortcut({ 
  text, 
  shortcut, 
  position = 'top', 
  children 
}) {
  return (
    <div className="tooltip-wrapper">
      {children}
      <div className={`tooltip tooltip-${position}`}>
        <span className="tooltip-text">{text}</span>
        {shortcut && (
          <>
            <span className="tooltip-separator">·</span>
            <kbd className="tooltip-key">{shortcut}</kbd>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * ButtonWithShortcut Component
 * 
 * Enhanced button that displays its keyboard shortcut
 * 
 * @param {Object} props
 * @param {string} props.shortcut - Keyboard shortcut
 * @param {string} props.label - Button label
 * @param {Function} props.onClick - Click handler
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.showShortcut - Whether to show shortcut in button (default: false)
 * @param {React.ReactNode} props.icon - Icon element
 */
export function ButtonWithShortcut({ 
  shortcut, 
  label, 
  onClick, 
  className = '', 
  showShortcut = false,
  icon,
  ...props 
}) {
  return (
    <TooltipWithShortcut text={label} shortcut={shortcut}>
      <button 
        className={`btn-with-shortcut ${className}`}
        onClick={onClick}
        aria-label={`${label} (${shortcut})`}
        {...props}
      >
        {icon && <span className="btn-icon">{icon}</span>}
        <span className="btn-label">{label}</span>
        {showShortcut && <kbd className="btn-shortcut">{shortcut}</kbd>}
      </button>
    </TooltipWithShortcut>
  );
}

/**
 * ShortcutBadge Component
 * 
 * Small badge showing a keyboard shortcut
 * Can be used inline or as an overlay
 * 
 * @param {Object} props
 * @param {string} props.shortcut - The keyboard shortcut
 * @param {string} props.className - Additional CSS classes
 */
export function ShortcutBadge({ shortcut, className = '' }) {
  return (
    <span className={`shortcut-badge ${className}`}>
      <kbd>{shortcut}</kbd>
    </span>
  );
}

/**
 * InlineShortcut Component
 * 
 * Displays a keyboard shortcut inline with text
 * Example: "Search (/) or use the menu"
 * 
 * @param {Object} props
 * @param {string} props.shortcut - The keyboard shortcut
 */
export function InlineShortcut({ shortcut }) {
  return (
    <kbd className="inline-shortcut">{shortcut}</kbd>
  );
}

export default ShortcutHint;
