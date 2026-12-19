/**
 * Canvas Color Utilities
 * Helper functions to get theme-aware colors for canvas rendering
 */

/**
 * Get computed CSS variable value from root
 * @param {string} variableName - CSS variable name (with or without --)
 * @returns {string} Computed color value
 */
export function getCSSVariable(variableName) {
  const name = variableName.startsWith('--') ? variableName : `--${variableName}`;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/**
 * Get theme-aware colors for canvas rendering
 * Returns an object with all commonly used colors
 * @returns {object} Color palette object
 */
export function getCanvasColors() {
  return {
    // Accent colors
    primary: getCSSVariable('--accent-primary'),
    secondary: getCSSVariable('--accent-secondary'),
    tertiary: getCSSVariable('--accent-tertiary'),
    success: getCSSVariable('--accent-success'),
    warning: getCSSVariable('--accent-warning'),
    
    // Text colors
    textPrimary: getCSSVariable('--text-primary'),
    textSecondary: getCSSVariable('--text-secondary'),
    textMuted: getCSSVariable('--text-muted'),
    
    // Background colors
    bgPrimary: getCSSVariable('--bg-primary'),
    bgSecondary: getCSSVariable('--bg-secondary'),
    bgTertiary: getCSSVariable('--bg-tertiary'),
    
    // Cell colors (for visualizations)
    cellDefault: getCSSVariable('--cell-default'),
    cellComputing: getCSSVariable('--cell-computing'),
    cellComputed: getCSSVariable('--cell-computed'),
    cellSelected: getCSSVariable('--cell-selected'),
    cellDependency: getCSSVariable('--cell-dependency'),
    cellBase: getCSSVariable('--cell-base'),
    
    // Border colors
    borderColor: getCSSVariable('--border-color'),
    borderActive: getCSSVariable('--border-active'),
  };
}

/**
 * Convert hex color to rgba
 * @param {string} hex - Hex color code
 * @param {number} alpha - Alpha value (0-1)
 * @returns {string} RGBA color string
 */
export function hexToRgba(hex, alpha = 1) {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Parse hex values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Get color for node state (used in graph/tree visualizations)
 * @param {string} state - Node state (visiting, visited, default, etc.)
 * @param {object} colors - Color palette from getCanvasColors()
 * @returns {string} Color value
 */
export function getNodeColor(state, colors) {
  switch (state) {
    case 'visiting':
    case 'comparing':
    case 'highlight':
    case 'current':
      return colors.warning;
    case 'inserting':
      return colors.success;
    case 'deleting':
      return colors.secondary;
    case 'rotating':
    case 'searching':
      return colors.tertiary;
    case 'visited':
    case 'computed':
      return colors.primary;
    default:
      return colors.bgTertiary;
  }
}

/**
 * Get border color for node state
 * @param {string} state - Node state
 * @param {object} colors - Color palette from getCanvasColors()
 * @returns {string} Color value
 */
export function getNodeBorderColor(state, colors) {
  const color = getNodeColor(state, colors);
  // For default state, use border color instead
  if (state === 'default') {
    return colors.borderColor;
  }
  return color;
}

/**
 * Create a gradient for canvas context
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} radius - Gradient radius
 * @param {string} color1 - Start color
 * @param {string} color2 - End color
 * @returns {CanvasGradient} Gradient object
 */
export function createNodeGradient(ctx, x, y, radius, color1, color2) {
  const gradient = ctx.createRadialGradient(x - 5, y - 5, 0, x, y, radius);
  gradient.addColorStop(0, color1);
  gradient.addColorStop(1, color2);
  return gradient;
}

/**
 * Lighten a hex color
 * @param {string} hex - Hex color
 * @param {number} percent - Percentage to lighten (0-100)
 * @returns {string} Lightened hex color
 */
export function lightenColor(hex, percent) {
  hex = hex.replace('#', '');
  const num = parseInt(hex, 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, (num >> 16) + amt);
  const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
  const B = Math.min(255, (num & 0x0000FF) + amt);
  return `#${(0x1000000 + (R << 16) + (G << 8) + B).toString(16).slice(1)}`;
}

/**
 * Darken a hex color
 * @param {string} hex - Hex color
 * @param {number} percent - Percentage to darken (0-100)
 * @returns {string} Darkened hex color
 */
export function darkenColor(hex, percent) {
  hex = hex.replace('#', '');
  const num = parseInt(hex, 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.max(0, (num >> 16) - amt);
  const G = Math.max(0, ((num >> 8) & 0x00FF) - amt);
  const B = Math.max(0, (num & 0x0000FF) - amt);
  return `#${(0x1000000 + (R << 16) + (G << 8) + B).toString(16).slice(1)}`;
}
