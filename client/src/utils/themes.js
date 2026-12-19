/**
 * Theme System for DS Visualizer
 * Complete color palette definitions for dark and light modes
 */

export const themes = {
  dark: {
    // Background colors
    '--bg-primary': '#0a0a12',
    '--bg-secondary': '#10101e',
    '--bg-tertiary': '#16162a',
    '--bg-card': 'rgba(16, 16, 30, 0.7)',
    '--bg-glass': 'rgba(16, 16, 30, 0.5)',
    '--bg-hover': 'rgba(139, 92, 246, 0.1)',
    
    // Text colors
    '--text-primary': '#e4e2f0',
    '--text-secondary': '#9896b0',
    '--text-muted': '#5c5a78',
    '--text-accent': '#c4b5fd',
    
    // Accent colors
    '--accent-primary': '#8b5cf6',
    '--accent-secondary': '#f472b6',
    '--accent-tertiary': '#38bdf8',
    '--accent-success': '#34d399',
    '--accent-warning': '#fbbf24',
    '--accent-gradient': 'linear-gradient(135deg, #8b5cf6 0%, #38bdf8 100%)',
    '--accent-gradient-2': 'linear-gradient(135deg, #f472b6 0%, #8b5cf6 100%)',
    
    // Cell colors (for visualizations)
    '--cell-default': '#14142a',
    '--cell-computing': '#f472b6',
    '--cell-computed': '#8b5cf6',
    '--cell-selected': '#fbbf24',
    '--cell-dependency': '#38bdf8',
    '--cell-base': '#a78bfa',
    '--cell-infinity': '#18182e',
    
    // Border colors
    '--border-color': 'rgba(139, 92, 246, 0.18)',
    '--border-active': 'rgba(139, 92, 246, 0.5)',
    
    // Shadows
    '--shadow-sm': '0 2px 8px rgba(0, 0, 0, 0.3)',
    '--shadow-md': '0 4px 20px rgba(0, 0, 0, 0.4)',
    '--shadow-lg': '0 8px 40px rgba(0, 0, 0, 0.5)',
    '--shadow-glow': '0 0 20px rgba(139, 92, 246, 0.3)',
    '--shadow-glow-pink': '0 0 20px rgba(244, 114, 182, 0.3)',
    '--shadow-glow-blue': '0 0 20px rgba(56, 189, 248, 0.3)',
  },
  
  light: {
    // Background colors - clean, bright, professional
    '--bg-primary': '#ffffff',
    '--bg-secondary': '#f8f9fa',
    '--bg-tertiary': '#e9ecef',
    '--bg-card': 'rgba(255, 255, 255, 0.9)',
    '--bg-glass': 'rgba(248, 249, 250, 0.8)',
    '--bg-hover': 'rgba(124, 58, 237, 0.08)',
    
    // Text colors - high contrast for WCAG compliance (4.5:1 minimum)
    '--text-primary': '#212529',      // 15.3:1 contrast on white
    '--text-secondary': '#495057',    // 8.6:1 contrast on white
    '--text-muted': '#6c757d',        // 4.5:1 contrast on white
    '--text-accent': '#5b21b6',       // 7.8:1 contrast on white
    
    // Accent colors - vibrant but accessible
    '--accent-primary': '#7c3aed',    // Vivid purple
    '--accent-secondary': '#db2777',  // Deep pink
    '--accent-tertiary': '#0284c7',   // Bright blue
    '--accent-success': '#059669',    // Emerald green
    '--accent-warning': '#d97706',    // Amber orange
    '--accent-gradient': 'linear-gradient(135deg, #7c3aed 0%, #0284c7 100%)',
    '--accent-gradient-2': 'linear-gradient(135deg, #db2777 0%, #7c3aed 100%)',
    
    // Cell colors (for visualizations) - bright, distinguishable
    '--cell-default': '#f1f5f9',
    '--cell-computing': '#fce7f3',
    '--cell-computed': '#ede9fe',
    '--cell-selected': '#fef3c7',
    '--cell-dependency': '#dbeafe',
    '--cell-base': '#e9d5ff',
    '--cell-infinity': '#f8fafc',
    
    // Border colors - subtle but visible
    '--border-color': 'rgba(124, 58, 237, 0.2)',
    '--border-active': 'rgba(124, 58, 237, 0.6)',
    
    // Shadows - lighter, softer
    '--shadow-sm': '0 1px 3px rgba(0, 0, 0, 0.1)',
    '--shadow-md': '0 4px 6px rgba(0, 0, 0, 0.1)',
    '--shadow-lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
    '--shadow-glow': '0 0 20px rgba(124, 58, 237, 0.2)',
    '--shadow-glow-pink': '0 0 20px rgba(219, 39, 119, 0.2)',
    '--shadow-glow-blue': '0 0 20px rgba(2, 132, 199, 0.2)',
  }
};

/**
 * Apply theme to document root
 * @param {string} themeName - 'dark' or 'light'
 */
export function applyTheme(themeName) {
  const theme = themes[themeName];
  if (!theme) {
    console.error(`Theme "${themeName}" not found`);
    return;
  }
  
  const root = document.documentElement;
  Object.entries(theme).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
}

/**
 * Get saved theme from localStorage or system preference
 * @returns {string} 'dark' or 'light'
 */
export function getSavedTheme() {
  // Check localStorage first
  const savedTheme = localStorage.getItem('ds-visualizer-theme');
  if (savedTheme && (savedTheme === 'dark' || savedTheme === 'light')) {
    return savedTheme;
  }
  
  // Fall back to system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  
  return 'dark'; // Default to dark theme
}

/**
 * Save theme preference to localStorage
 * @param {string} themeName - 'dark' or 'light'
 */
export function saveTheme(themeName) {
  localStorage.setItem('ds-visualizer-theme', themeName);
}
