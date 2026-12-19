import { useEffect, useCallback, useRef } from 'react';
import { matchesShortcut, isInputField } from '../utils/shortcuts';

/**
 * Custom hook for managing keyboard shortcuts
 * Provides global keyboard event listener with conflict prevention
 * 
 * @param {Object} shortcuts - Object mapping keys to callback functions
 * @param {Object} options - Configuration options
 * @param {boolean} options.enabled - Whether shortcuts are enabled (default: true)
 * @param {boolean} options.ignoreInputFields - Whether to ignore shortcuts in input fields (default: true)
 * @param {string[]} options.excludeKeys - Array of keys to exclude from handling
 * @returns {Object} Hook state and methods
 */
const useKeyboardShortcuts = (shortcuts = {}, options = {}) => {
  const {
    enabled = true,
    ignoreInputFields = true,
    excludeKeys = []
  } = options;
  
  const shortcutsRef = useRef(shortcuts);
  const optionsRef = useRef(options);
  
  // Update refs when props change
  useEffect(() => {
    shortcutsRef.current = shortcuts;
    optionsRef.current = options;
  }, [shortcuts, options]);
  
  /**
   * Handle keyboard events
   */
  const handleKeyDown = useCallback((event) => {
    // Check if shortcuts are enabled
    if (!enabled) return;
    
    // Check if we should ignore this event (e.g., in input fields)
    if (ignoreInputFields && isInputField(event)) {
      // Allow specific keys even in input fields (like Escape)
      if (event.key !== 'Escape') {
        return;
      }
    }
    
    // Check if key is excluded
    if (excludeKeys.includes(event.key)) {
      return;
    }
    
    // Check all registered shortcuts
    const currentShortcuts = shortcutsRef.current;
    
    for (const [key, callback] of Object.entries(currentShortcuts)) {
      if (matchesShortcut(event, key)) {
        // Prevent default browser behavior
        event.preventDefault();
        event.stopPropagation();
        
        // Execute callback
        if (typeof callback === 'function') {
          callback(event);
        }
        
        // Break after first match
        break;
      }
    }
  }, [enabled, ignoreInputFields, excludeKeys]);
  
  /**
   * Set up global keyboard event listener
   */
  useEffect(() => {
    if (!enabled) return;
    
    // Add event listener
    window.addEventListener('keydown', handleKeyDown);
    
    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, handleKeyDown]);
  
  /**
   * Manually trigger a shortcut
   */
  const triggerShortcut = useCallback((key) => {
    const callback = shortcutsRef.current[key];
    if (typeof callback === 'function') {
      callback({ key, synthetic: true });
    }
  }, []);
  
  /**
   * Check if a key is registered
   */
  const hasShortcut = useCallback((key) => {
    return key in shortcutsRef.current;
  }, []);
  
  return {
    triggerShortcut,
    hasShortcut
  };
};

/**
 * Hook for managing a single keyboard shortcut
 * Simpler alternative to useKeyboardShortcuts for single key handling
 * 
 * @param {string} key - The key to listen for
 * @param {Function} callback - The callback to execute
 * @param {Object} options - Configuration options
 */
export const useKeyboardShortcut = (key, callback, options = {}) => {
  const shortcuts = { [key]: callback };
  return useKeyboardShortcuts(shortcuts, options);
};

/**
 * Hook for managing context-specific shortcuts (e.g., only in a specific component)
 * 
 * @param {Object} shortcuts - Object mapping keys to callbacks
 * @param {React.RefObject} targetRef - Ref to the target element (optional)
 * @param {Object} options - Configuration options
 */
export const useLocalKeyboardShortcuts = (shortcuts = {}, targetRef = null, options = {}) => {
  const {
    enabled = true,
    ignoreInputFields = true
  } = options;
  
  const shortcutsRef = useRef(shortcuts);
  
  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);
  
  const handleKeyDown = useCallback((event) => {
    if (!enabled) return;
    
    if (ignoreInputFields && isInputField(event)) {
      if (event.key !== 'Escape') return;
    }
    
    const currentShortcuts = shortcutsRef.current;
    
    for (const [key, callback] of Object.entries(currentShortcuts)) {
      if (matchesShortcut(event, key)) {
        event.preventDefault();
        event.stopPropagation();
        
        if (typeof callback === 'function') {
          callback(event);
        }
        
        break;
      }
    }
  }, [enabled, ignoreInputFields]);
  
  useEffect(() => {
    if (!enabled) return;
    
    const element = targetRef?.current || window;
    
    element.addEventListener('keydown', handleKeyDown);
    
    return () => {
      element.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, handleKeyDown, targetRef]);
};

/**
 * Hook for managing shortcuts with modifier keys (Ctrl, Alt, Shift)
 * 
 * @param {Object} modifierShortcuts - Object mapping modifier+key combinations to callbacks
 * Example: { 'Ctrl+s': saveCallback, 'Alt+Enter': submitCallback }
 */
export const useModifierShortcuts = (modifierShortcuts = {}, options = {}) => {
  return useKeyboardShortcuts(modifierShortcuts, options);
};

/**
 * Hook to temporarily disable shortcuts
 * Useful for modals, overlays, or specific UI states
 * 
 * @returns {Object} Control methods
 */
export const useShortcutLock = () => {
  const isLockedRef = useRef(false);
  
  const lock = useCallback(() => {
    isLockedRef.current = true;
  }, []);
  
  const unlock = useCallback(() => {
    isLockedRef.current = false;
  }, []);
  
  const isLocked = useCallback(() => {
    return isLockedRef.current;
  }, []);
  
  return {
    lock,
    unlock,
    isLocked
  };
};

/**
 * Hook for handling sequential key combinations (e.g., "g" then "h" for GitHub)
 * 
 * @param {Array} sequence - Array of keys in sequence
 * @param {Function} callback - Callback to execute when sequence is completed
 * @param {number} timeout - Time window for sequence completion (ms)
 */
export const useKeySequence = (sequence = [], callback, timeout = 1000) => {
  const sequenceRef = useRef([]);
  const timeoutRef = useRef(null);
  
  const handleKeyDown = useCallback((event) => {
    if (isInputField(event)) return;
    
    const key = event.key.toLowerCase();
    
    // Add key to sequence
    sequenceRef.current.push(key);
    
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Check if sequence matches
    const currentSequence = sequenceRef.current.join('');
    const targetSequence = sequence.join('').toLowerCase();
    
    if (currentSequence === targetSequence) {
      // Sequence matched!
      event.preventDefault();
      callback(event);
      sequenceRef.current = [];
      return;
    }
    
    // Check if we're on the right track
    if (!targetSequence.startsWith(currentSequence)) {
      // Wrong key, reset
      sequenceRef.current = [key];
    }
    
    // Set timeout to reset sequence
    timeoutRef.current = setTimeout(() => {
      sequenceRef.current = [];
    }, timeout);
  }, [sequence, callback, timeout]);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [handleKeyDown]);
};

export default useKeyboardShortcuts;
