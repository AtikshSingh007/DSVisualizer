/**
 * Comprehensive keyboard shortcut definitions for DSVisualizer
 * Organized by category with descriptions and key bindings
 */

export const shortcuts = {
  global: {
    '/': {
      action: 'Focus search',
      description: 'Quickly jump to the search bar to find algorithms',
      category: 'Navigation'
    },
    '?': {
      action: 'Show shortcuts help',
      description: 'Display this keyboard shortcuts guide',
      category: 'Help'
    },
    't': {
      action: 'Toggle theme',
      description: 'Switch between dark and light themes',
      category: 'Appearance'
    },
    'Escape': {
      action: 'Close modal/overlay',
      description: 'Close any open modal, search, or overlay',
      category: 'Navigation'
    }
  },
  
  visualizer: {
    ' ': {
      action: 'Play/Pause',
      description: 'Toggle visualization playback',
      displayKey: 'Space',
      category: 'Playback'
    },
    'ArrowRight': {
      action: 'Step forward',
      description: 'Advance to the next visualization step',
      displayKey: '→',
      category: 'Playback'
    },
    'ArrowLeft': {
      action: 'Step backward',
      description: 'Go back to the previous visualization step',
      displayKey: '←',
      category: 'Playback'
    },
    'ArrowUp': {
      action: 'Increase speed',
      description: 'Speed up the visualization playback',
      displayKey: '↑',
      category: 'Playback'
    },
    'ArrowDown': {
      action: 'Decrease speed',
      description: 'Slow down the visualization playback',
      displayKey: '↓',
      category: 'Playback'
    },
    'r': {
      action: 'Reset',
      description: 'Reset the visualization to the initial state',
      category: 'Control'
    },
    's': {
      action: 'Share',
      description: 'Open share modal to share current visualization',
      category: 'Actions'
    },
    'e': {
      action: 'Export code',
      description: 'Export the algorithm code in various languages',
      category: 'Actions'
    },
    'c': {
      action: 'Challenge mode',
      description: 'Start a challenge related to the current algorithm',
      category: 'Actions'
    }
  },
  
  editor: {
    'Ctrl+Enter': {
      action: 'Run code',
      description: 'Execute the current code in the editor',
      displayKey: 'Ctrl + Enter',
      category: 'Editor'
    },
    'Ctrl+/': {
      action: 'Toggle comment',
      description: 'Comment or uncomment selected lines',
      displayKey: 'Ctrl + /',
      category: 'Editor'
    }
  }
};

/**
 * Get all shortcuts organized by category
 * @returns {Object} Shortcuts grouped by category
 */
export const getShortcutsByCategory = () => {
  const categorized = {
    'Navigation': [],
    'Help': [],
    'Appearance': [],
    'Playback': [],
    'Control': [],
    'Actions': [],
    'Editor': []
  };
  
  // Process all shortcut groups
  Object.entries(shortcuts).forEach(([group, shortcuts]) => {
    Object.entries(shortcuts).forEach(([key, config]) => {
      const category = config.category;
      if (categorized[category]) {
        categorized[category].push({
          key,
          displayKey: config.displayKey || key,
          action: config.action,
          description: config.description,
          group
        });
      }
    });
  });
  
  // Remove empty categories
  Object.keys(categorized).forEach(category => {
    if (categorized[category].length === 0) {
      delete categorized[category];
    }
  });
  
  return categorized;
};

/**
 * Get formatted key display (e.g., "Ctrl + K", "⌘ + K" on Mac)
 * @param {string} key - The key combination
 * @returns {string} Formatted key display
 */
export const formatKeyDisplay = (key) => {
  const isMac = typeof navigator !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0;
  
  let formatted = key;
  
  // Replace modifier keys with symbols
  if (isMac) {
    formatted = formatted
      .replace('Ctrl', '⌘')
      .replace('Alt', '⌥')
      .replace('Shift', '⇧');
  } else {
    formatted = formatted
      .replace('Ctrl', 'Ctrl')
      .replace('Alt', 'Alt')
      .replace('Shift', 'Shift');
  }
  
  // Replace arrow keys with symbols
  formatted = formatted
    .replace('ArrowUp', '↑')
    .replace('ArrowDown', '↓')
    .replace('ArrowLeft', '←')
    .replace('ArrowRight', '→');
  
  return formatted;
};

/**
 * Check if a key combination matches a shortcut
 * @param {KeyboardEvent} event - The keyboard event
 * @param {string} shortcutKey - The shortcut key to match
 * @returns {boolean} Whether the event matches the shortcut
 */
export const matchesShortcut = (event, shortcutKey) => {
  const { key, ctrlKey, metaKey, altKey, shiftKey } = event;
  
  // Handle simple keys (single character)
  if (shortcutKey.length === 1) {
    return key.toLowerCase() === shortcutKey.toLowerCase() && 
           !ctrlKey && !metaKey && !altKey && !shiftKey;
  }
  
  // Handle special keys
  if (shortcutKey === 'Escape' || shortcutKey === ' ' || shortcutKey.startsWith('Arrow')) {
    return key === shortcutKey && !ctrlKey && !metaKey && !altKey && !shiftKey;
  }
  
  // Handle modifier combinations
  if (shortcutKey.includes('+')) {
    const parts = shortcutKey.split('+').map(p => p.trim());
    const hasCtrl = parts.includes('Ctrl');
    const hasAlt = parts.includes('Alt');
    const hasShift = parts.includes('Shift');
    const mainKey = parts[parts.length - 1];
    
    return key === mainKey &&
           (hasCtrl ? (ctrlKey || metaKey) : !ctrlKey && !metaKey) &&
           (hasAlt ? altKey : !altKey) &&
           (hasShift ? shiftKey : !shiftKey);
  }
  
  return false;
};

/**
 * Check if the event target is an input field (should ignore shortcuts)
 * @param {Event} event - The event to check
 * @returns {boolean} Whether the target is an input field
 */
export const isInputField = (event) => {
  const target = event.target;
  const tagName = target.tagName.toLowerCase();
  const isEditable = target.contentEditable === 'true';
  
  return (
    tagName === 'input' ||
    tagName === 'textarea' ||
    tagName === 'select' ||
    isEditable
  );
};

/**
 * Get shortcut for a specific action
 * @param {string} action - The action name
 * @returns {string|null} The shortcut key or null if not found
 */
export const getShortcutForAction = (action) => {
  for (const group of Object.values(shortcuts)) {
    for (const [key, config] of Object.entries(group)) {
      if (config.action.toLowerCase() === action.toLowerCase()) {
        return config.displayKey || key;
      }
    }
  }
  return null;
};

export default shortcuts;
