/**
 * Fuzzy Search Utility using Fuse.js
 * Provides typo-tolerant search across all algorithms
 */

import Fuse from 'fuse.js';
import searchIndex from './searchIndex';

/**
 * Fuse.js configuration options
 * - threshold: 0.4 = moderate fuzzy matching (0.0 = perfect match, 1.0 = match anything)
 * - keys: fields to search in with weights
 * - minMatchCharLength: minimum character length to start matching
 * - includeScore: include match score in results
 * - includeMatches: include match information for highlighting
 */
const fuseOptions = {
  // Fuzzy matching threshold (lower = stricter)
  threshold: 0.4,
  
  // Distance to search (higher = more tolerant of typos far from each other)
  distance: 100,
  
  // Minimum character length to be considered a match
  minMatchCharLength: 2,
  
  // Include score and matches for ranking and highlighting
  includeScore: true,
  includeMatches: true,
  
  // Keys to search with weights (higher weight = more important)
  keys: [
    {
      name: 'name',
      weight: 2.0  // Highest priority: algorithm name
    },
    {
      name: 'aliases',
      weight: 1.5  // High priority: common aliases
    },
    {
      name: 'keywords',
      weight: 1.0  // Medium priority: related keywords
    },
    {
      name: 'category',
      weight: 0.8  // Lower priority: category
    },
    {
      name: 'description',
      weight: 0.5  // Lowest priority: description text
    }
  ],
  
  // Use extended search for better results
  useExtendedSearch: false,
  
  // Sort by score (best matches first)
  shouldSort: true
};

// Create Fuse instance
const fuse = new Fuse(searchIndex, fuseOptions);

/**
 * Search algorithms with fuzzy matching
 * @param {string} query - Search query
 * @param {Object} filters - Optional filters (category, difficulty, visualizer)
 * @returns {Array} Array of matching algorithms with scores
 */
export function searchAlgorithms(query, filters = {}) {
  // Handle empty query
  if (!query || query.trim() === '') {
    return [];
  }
  
  // Perform fuzzy search
  let results = fuse.search(query);
  
  // Apply filters if provided
  if (filters.category) {
    results = results.filter(result => result.item.category === filters.category);
  }
  
  if (filters.difficulty) {
    results = results.filter(result => result.item.difficulty === filters.difficulty);
  }
  
  if (filters.visualizer) {
    results = results.filter(result => result.item.visualizer === filters.visualizer);
  }
  
  // Transform results to include score and match information
  return results.map(result => ({
    algorithm: result.item,
    score: result.score,
    matches: result.matches,
    // Add relevance percentage (inverted score for better UX)
    relevance: Math.round((1 - result.score) * 100)
  }));
}

/**
 * Get search suggestions based on partial query
 * Returns top 5 most relevant results
 * @param {string} query - Partial search query
 * @returns {Array} Top 5 matching algorithms
 */
export function getSearchSuggestions(query) {
  if (!query || query.trim().length < 2) {
    return [];
  }
  
  const results = searchAlgorithms(query);
  return results.slice(0, 5); // Return top 5 suggestions
}

/**
 * Search by exact ID
 * @param {string} id - Algorithm ID
 * @returns {Object|null} Algorithm object or null
 */
export function searchById(id) {
  return searchIndex.find(algo => algo.id === id) || null;
}

/**
 * Search by category with optional query
 * @param {string} category - Category name
 * @param {string} query - Optional search query within category
 * @returns {Array} Matching algorithms
 */
export function searchByCategory(category, query = '') {
  const categoryResults = searchIndex.filter(algo => algo.category === category);
  
  if (!query || query.trim() === '') {
    return categoryResults.map(algo => ({ algorithm: algo, score: 0, relevance: 100 }));
  }
  
  // Create temporary Fuse instance for category-specific search
  const categoryFuse = new Fuse(categoryResults, fuseOptions);
  const results = categoryFuse.search(query);
  
  return results.map(result => ({
    algorithm: result.item,
    score: result.score,
    relevance: Math.round((1 - result.score) * 100)
  }));
}

/**
 * Get popular algorithms (can be enhanced with usage tracking)
 * Currently returns a curated list of commonly used algorithms
 * @param {number} count - Number of popular algorithms to return
 * @returns {Array} Popular algorithms
 */
export function getPopularAlgorithms(count = 10) {
  // Curated list of popular algorithm IDs
  const popularIds = [
    'bubble-sort',
    'quick-sort',
    'merge-sort',
    'bfs',
    'dfs',
    'dijkstra',
    'bst-search',
    'bst-insert',
    'reverse-linked-list',
    'balanced-parentheses',
    'edit-distance',
    'minimizing-coins'
  ];
  
  return popularIds
    .slice(0, count)
    .map(id => searchIndex.find(algo => algo.id === id))
    .filter(algo => algo !== undefined);
}

/**
 * Handle typos and common misspellings
 * This extends Fuse.js with custom corrections
 * @param {string} query - Search query
 * @returns {string} Corrected query
 */
export function correctTypos(query) {
  const corrections = {
    // Common typos
    'buuble': 'bubble',
    'quik': 'quick',
    'marge': 'merge',
    'dijkstar': 'dijkstra',
    'breadt': 'breadth',
    'dept': 'depth',
    'stac': 'stack',
    'que': 'queue',
    'linke': 'linked',
    'tre': 'tree',
    // Common abbreviations
    'bs': 'binary search',
    'bst': 'binary search tree',
    'dp': 'dynamic programming',
    'dfs': 'depth first search',
    'bfs': 'breadth first search',
    'll': 'linked list',
    'avl': 'avl tree'
  };
  
  const lowerQuery = query.toLowerCase().trim();
  
  // Check for exact correction match
  if (corrections[lowerQuery]) {
    return corrections[lowerQuery];
  }
  
  // Check for partial corrections
  for (const [typo, correction] of Object.entries(corrections)) {
    if (lowerQuery.includes(typo)) {
      return lowerQuery.replace(typo, correction);
    }
  }
  
  return query;
}

/**
 * Smart search with auto-correction
 * Attempts to correct typos before searching
 * @param {string} query - Search query
 * @param {Object} filters - Optional filters
 * @returns {Array} Search results
 */
export function smartSearch(query, filters = {}) {
  // Try original query first
  let results = searchAlgorithms(query, filters);
  
  // If no results, try corrected query
  if (results.length === 0) {
    const correctedQuery = correctTypos(query);
    if (correctedQuery !== query) {
      results = searchAlgorithms(correctedQuery, filters);
    }
  }
  
  return results;
}

export default {
  searchAlgorithms,
  getSearchSuggestions,
  searchById,
  searchByCategory,
  getPopularAlgorithms,
  correctTypos,
  smartSearch
};
