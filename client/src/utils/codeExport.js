/**
 * Code Export Utilities
 * Handles template selection, code generation, and export functionality
 */

// Template mapping: algorithm -> template category
const templateMapping = {
  // Sorting algorithms
  'bubble-sort': { category: 'sorting', function: 'bubbleSort' },
  'quick-sort': { category: 'sorting', function: 'quickSort' },
  'merge-sort': { category: 'sorting', function: 'mergeSort' },
  'selection-sort': { category: 'sorting', function: 'bubbleSort' }, // Similar structure
  'insertion-sort': { category: 'sorting', function: 'bubbleSort' },
  'heap-sort': { category: 'sorting', function: 'mergeSort' },
  
  // Graph algorithms
  'bfs': { category: 'graph', function: 'bfs' },
  'dfs': { category: 'graph', function: 'dfs' },
  'dijkstra': { category: 'graph', function: 'dijkstra' },
  'shortest-path': { category: 'graph', function: 'dijkstra' },
  
  // Tree algorithms
  'bst-insert': { category: 'tree', function: 'bstInsert' },
  'bst-search': { category: 'tree', function: 'bstSearch' },
  'avl-insert': { category: 'tree', function: 'avlInsert' },
  'tree-traversal': { category: 'tree', function: 'inorderTraversal' },
  
  // Dynamic Programming
  'coin-change': { category: 'dp', function: 'coinChange' },
  'edit-distance': { category: 'dp', function: 'editDistance' },
  'lcs': { category: 'dp', function: 'longestCommonSubsequence' },
  'knapsack': { category: 'dp', function: 'knapsack' },
  
  // Linked List
  'linked-list-insert': { category: 'linkedlist', function: 'insertAtHead' },
  'linked-list-reverse': { category: 'linkedlist', function: 'reverseList' },
  'linked-list-cycle': { category: 'linkedlist', function: 'hasCycle' },
  
  // Stack/Queue
  'stack': { category: 'linkedlist', function: 'Stack' },
  'queue': { category: 'linkedlist', function: 'Queue' },
};

// Language file extensions
const fileExtensions = {
  javascript: 'js',
  python: 'py',
  cpp: 'cpp',
  java: 'java',
};

// Language display names
const languageNames = {
  javascript: 'JavaScript',
  python: 'Python',
  cpp: 'C++',
  java: 'Java',
};

/**
 * Get the appropriate template category for an algorithm
 * @param {string} algorithmId - Algorithm identifier
 * @returns {object} Template info with category and function name
 */
export function getTemplateInfo(algorithmId) {
  const normalized = algorithmId.toLowerCase().replace(/\s+/g, '-');
  return templateMapping[normalized] || { category: 'sorting', function: 'bubbleSort' };
}

/**
 * Load and extract specific function from template file
 * @param {string} algorithmId - Algorithm identifier  
 * @param {string} language - Target language (javascript, python, cpp, java)
 * @returns {Promise<string>} Generated code template
 */
export async function getCodeTemplate(algorithmId, language) {
  try {
    const templateInfo = getTemplateInfo(algorithmId);
    const { category, function: functionName } = templateInfo;
    
    // Load the template file
    const templatePath = `/src/templates/${language}/${category}.${fileExtensions[language]}`;
    const response = await fetch(templatePath);
    
    if (!response.ok) {
      throw new Error(`Template not found: ${templatePath}`);
    }
    
    const fullTemplate = await response.text();
    
    // Extract the specific function (basic extraction, could be more sophisticated)
    const extractedCode = extractFunction(fullTemplate, functionName, language);
    
    return extractedCode || fullTemplate;
  } catch (error) {
    console.error('Error loading template:', error);
    return getDefaultTemplate(algorithmId, language);
  }
}

/**
 * Extract a specific function from template code
 * @param {string} code - Full template code
 * @param {string} functionName - Function/class to extract
 * @param {string} language - Programming language
 * @returns {string} Extracted code
 */
function extractFunction(code, functionName, language) {
  // For now, return full code
  // Could implement more sophisticated extraction using AST parsing
  return code;
}

/**
 * Get a default template when specific template is not available
 * @param {string} algorithmId - Algorithm identifier
 * @param {string} language - Target language
 * @returns {string} Default template code
 */
function getDefaultTemplate(algorithmId, language) {
  const templates = {
    javascript: `// ${algorithmId} - JavaScript Implementation
// Time Complexity: O(n)
// Space Complexity: O(1)

function ${algorithmId.replace(/-/g, '')}(arr) {
  // TODO: Implement algorithm
  return arr;
}

// Example usage:
const result = ${algorithmId.replace(/-/g, '')}([5, 3, 8, 1, 9]);
console.log(result);
`,
    python: `"""
${algorithmId} - Python Implementation
Time Complexity: O(n)
Space Complexity: O(1)
"""

def ${algorithmId.replace(/-/g, '_')}(arr):
    # TODO: Implement algorithm
    return arr

# Example usage:
if __name__ == "__main__":
    result = ${algorithmId.replace(/-/g, '_')}([5, 3, 8, 1, 9])
    print(result)
`,
    cpp: `/**
 * ${algorithmId} - C++ Implementation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

#include <vector>
#include <iostream>
using namespace std;

void ${algorithmId.replace(/-/g, '_')}(vector<int>& arr) {
    // TODO: Implement algorithm
}

int main() {
    vector<int> arr = {5, 3, 8, 1, 9};
    ${algorithmId.replace(/-/g, '_')}(arr);
    
    for (int num : arr) {
        cout << num << " ";
    }
    return 0;
}
`,
    java: `/**
 * ${algorithmId} - Java Implementation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

public class Algorithm {
    public static void ${algorithmId.replace(/-/g, '')}(int[] arr) {
        // TODO: Implement algorithm
    }
    
    public static void main(String[] args) {
        int[] arr = {5, 3, 8, 1, 9};
        ${algorithmId.replace(/-/g, '')}(arr);
        
        for (int num : arr) {
            System.out.print(num + " ");
        }
    }
}
`,
  };
  
  return templates[language] || templates.javascript;
}

/**
 * Copy code to clipboard
 * @param {string} code - Code to copy
 * @returns {Promise<boolean>} Success status
 */
export async function copyToClipboard(code) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(code);
      return true;
    } else {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      return success;
    }
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

/**
 * Download code as a file
 * @param {string} code - Code content
 * @param {string} filename - Base filename (without extension)
 * @param {string} language - Programming language
 */
export function exportToFile(code, filename, language) {
  try {
    const extension = fileExtensions[language] || 'txt';
    const fullFilename = `${filename}.${extension}`;
    
    // Create blob and download link
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = fullFilename;
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Failed to export file:', error);
    return false;
  }
}

/**
 * Get language name for display
 * @param {string} language - Language key
 * @returns {string} Display name
 */
export function getLanguageName(language) {
  return languageNames[language] || language;
}

/**
 * Get file extension for language
 * @param {string} language - Language key
 * @returns {string} File extension
 */
export function getFileExtension(language) {
  return fileExtensions[language] || 'txt';
}

/**
 * Get all supported languages
 * @returns {Array<{key: string, name: string, extension: string}>}
 */
export function getSupportedLanguages() {
  return Object.keys(languageNames).map(key => ({
    key,
    name: languageNames[key],
    extension: fileExtensions[key],
  }));
}
