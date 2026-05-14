/**
 * CSES DP Problems — frontend definitions
 * Contains metadata, default code, and input schemas for each problem
 */

const csesProblems = [
  {
    id: 'dice-combinations',
    title: 'Dice Combinations',
    difficulty: 'easy',
    dpType: '1d',
    description: 'Count the number of ways to construct sum n by throwing a dice one or more times. Each throw produces an outcome between 1 and 6.',
    approach: 'dp[i] = sum of dp[i-1] through dp[i-6]. Base case: dp[0] = 1.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    inputFields: [
      { name: 'n', label: 'Target Sum (n)', type: 'number', defaultValue: 10 }
    ],
    code: `function solve(dp, inputs) {
  const { n } = inputs;
  dp[0] = 1;
  for (let i = 1; i <= n; i++) {
    dp[i] = 0;
    for (let j = 1; j <= 6; j++) {
      if (i - j >= 0) {
        dp[i] = dp[i] + dp[i - j];
      }
    }
  }
  return dp;
}`
  },
  {
    id: 'minimizing-coins',
    title: 'Minimizing Coins',
    difficulty: 'easy',
    dpType: '1d',
    description: 'Given a set of coin values, find the minimum number of coins needed to make a target sum. Each coin can be used unlimited times.',
    approach: 'dp[i] = min(dp[i - c] + 1) for each coin c. Base: dp[0] = 0, rest = ∞.',
    complexity: { time: 'O(n × x)', space: 'O(x)' },
    inputFields: [
      { name: 'target', label: 'Target Sum', type: 'number', defaultValue: 11 },
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [1, 5, 7] }
    ],
    code: `function solve(dp, inputs) {
  const { target, coins } = inputs;
  dp[0] = 0;
  for (let i = 1; i <= target; i++) {
    dp[i] = Infinity;
    for (const c of coins) {
      if (i - c >= 0 && dp[i - c] !== Infinity) {
        dp[i] = Math.min(dp[i], dp[i - c] + 1);
      }
    }
  }
  return dp;
}`
  },
  {
    id: 'coin-combinations-1',
    title: 'Coin Combinations I',
    difficulty: 'easy',
    dpType: '1d',
    description: 'Count the number of distinct ways (order matters) to produce a sum x using given coins. Each coin can be used any number of times.',
    approach: 'dp[i] += dp[i - c] for each coin c. Base: dp[0] = 1.',
    complexity: { time: 'O(n × x)', space: 'O(x)' },
    inputFields: [
      { name: 'target', label: 'Target Sum', type: 'number', defaultValue: 9 },
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [2, 3, 5] }
    ],
    code: `function solve(dp, inputs) {
  const { target, coins } = inputs;
  dp[0] = 1;
  for (let i = 1; i <= target; i++) {
    dp[i] = 0;
    for (const c of coins) {
      if (i - c >= 0) {
        dp[i] = dp[i] + dp[i - c];
      }
    }
  }
  return dp;
}`
  },
  {
    id: 'coin-combinations-2',
    title: 'Coin Combinations II',
    difficulty: 'medium',
    dpType: '1d',
    description: 'Count the number of distinct unordered ways to produce a sum x using given coins. Each coin can be used any number of times, but order does not matter.',
    approach: 'Iterate coins in outer loop. dp[i] += dp[i - c]. Base: dp[0] = 1.',
    complexity: { time: 'O(n × x)', space: 'O(x)' },
    inputFields: [
      { name: 'target', label: 'Target Sum', type: 'number', defaultValue: 9 },
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [2, 3, 5] }
    ],
    code: `function solve(dp, inputs) {
  const { target, coins } = inputs;
  dp[0] = 1;
  for (let i = 1; i <= target; i++) dp[i] = 0;
  for (const c of coins) {
    for (let i = c; i <= target; i++) {
      dp[i] = dp[i] + dp[i - c];
    }
  }
  return dp;
}`
  },
  {
    id: 'removing-digits',
    title: 'Removing Digits',
    difficulty: 'easy',
    dpType: '1d',
    description: 'Given an integer n, on each step you may subtract one of the digits of the number from itself. Find the minimum number of steps to make the number equal to 0.',
    approach: 'dp[i] = min(dp[i - d] + 1) for each digit d in i. Base: dp[0] = 0.',
    complexity: { time: 'O(n × digits)', space: 'O(n)' },
    inputFields: [
      { name: 'n', label: 'Number (n)', type: 'number', defaultValue: 27 }
    ],
    code: `function solve(dp, inputs) {
  const { n } = inputs;
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    dp[i] = Infinity;
    const digits = String(i).split('').map(Number);
    for (const d of digits) {
      if (d > 0 && dp[i - d] !== Infinity) {
        dp[i] = Math.min(dp[i], dp[i - d] + 1);
      }
    }
  }
  return dp;
}`
  },
  {
    id: 'grid-paths',
    title: 'Grid Paths',
    difficulty: 'medium',
    dpType: '2d',
    description: 'Count the number of paths in an n×n grid from top-left to bottom-right, moving only right or down. Some squares may have traps.',
    approach: 'dp[i][j] = dp[i-1][j] + dp[i][j-1] if no trap. Base: dp[0][0] = 1.',
    complexity: { time: 'O(n²)', space: 'O(n²)' },
    inputFields: [
      { name: 'n', label: 'Grid Size (n)', type: 'number', defaultValue: 4 },
      { name: 'traps', label: 'Trap Positions [row,col]', type: 'array', defaultValue: [[1,2],[2,1]] }
    ],
    code: `function solve(dp, inputs) {
  const { n, traps } = inputs;
  const trapSet = new Set(traps.map(t => t[0] + ',' + t[1]));
  
  for (let i = 0; i < n; i++) {
    dp[i] = [];
    for (let j = 0; j < n; j++) {
      dp[i][j] = 0;
    }
  }
  
  if (trapSet.has('0,0')) return dp;
  dp[0][0] = 1;
  
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) continue;
      if (trapSet.has(i + ',' + j)) {
        dp[i][j] = 0;
        continue;
      }
      const top = i > 0 ? dp[i-1][j] : 0;
      const left = j > 0 ? dp[i][j-1] : 0;
      dp[i][j] = top + left;
    }
  }
  return dp;
}`
  },
  {
    id: 'edit-distance',
    title: 'Edit Distance',
    difficulty: 'medium',
    dpType: '2d',
    description: 'Find the minimum number of operations (insert, delete, replace) to transform one string into another (Levenshtein distance).',
    approach: 'dp[i][j] = min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1] + cost). Base: dp[i][0]=i, dp[0][j]=j.',
    complexity: { time: 'O(n × m)', space: 'O(n × m)' },
    inputFields: [
      { name: 'str1', label: 'String 1', type: 'string', defaultValue: 'LOVE' },
      { name: 'str2', label: 'String 2', type: 'string', defaultValue: 'MOVIE' }
    ],
    code: `function solve(dp, inputs) {
  const { str1, str2 } = inputs;
  const n = str1.length, m = str2.length;
  
  for (let i = 0; i <= n; i++) {
    dp[i] = [];
    for (let j = 0; j <= m; j++) {
      dp[i][j] = 0;
    }
  }
  
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (str1[i-1] === str2[j-1]) {
        dp[i][j] = dp[i-1][j-1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i-1][j],
          dp[i][j-1],
          dp[i-1][j-1]
        );
      }
    }
  }
  return dp;
}`
  },
  {
    id: 'book-shop',
    title: 'Book Shop',
    difficulty: 'medium',
    dpType: '2d',
    description: 'You have n books with prices and page counts, and a budget x. Find the maximum number of pages you can buy (0/1 Knapsack).',
    approach: 'dp[i][j] = max(dp[i-1][j], dp[i-1][j-price[i]] + pages[i]). Base: dp[0][j] = 0.',
    complexity: { time: 'O(n × x)', space: 'O(n × x)' },
    inputFields: [
      { name: 'budget', label: 'Budget', type: 'number', defaultValue: 10 },
      { name: 'prices', label: 'Prices', type: 'array', defaultValue: [4, 8, 5, 3] },
      { name: 'pages', label: 'Pages', type: 'array', defaultValue: [5, 12, 8, 1] }
    ],
    code: `function solve(dp, inputs) {
  const { budget, prices, pages } = inputs;
  const n = prices.length;
  
  for (let i = 0; i <= n; i++) {
    dp[i] = [];
    for (let j = 0; j <= budget; j++) {
      dp[i][j] = 0;
    }
  }
  
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j <= budget; j++) {
      dp[i][j] = dp[i-1][j];
      if (j >= prices[i-1]) {
        dp[i][j] = Math.max(dp[i][j], dp[i-1][j - prices[i-1]] + pages[i-1]);
      }
    }
  }
  return dp;
}`
  },
  {
    id: 'longest-increasing-subsequence',
    title: 'Longest Increasing Subsequence',
    difficulty: 'medium',
    dpType: '1d',
    description: 'Given an array of n integers, find the length of the longest strictly increasing subsequence.',
    approach: 'dp[i] = max(dp[j] + 1) for all j < i where arr[j] < arr[i]. Base: dp[i] = 1.',
    complexity: { time: 'O(n²)', space: 'O(n)' },
    inputFields: [
      { name: 'arr', label: 'Array', type: 'array', defaultValue: [6, 2, 5, 1, 7, 4, 8, 3] }
    ],
    code: `function solve(dp, inputs) {
  const { arr } = inputs;
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    dp[i] = 1;
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }
  return dp;
}`
  },
  {
    id: 'money-sums',
    title: 'Money Sums',
    difficulty: 'medium',
    dpType: '1d',
    description: 'You have n coins with certain values. Find all possible money sums you can create (each coin used at most once).',
    approach: 'Subset sum DP. dp[i] = 1 if achievable. For each coin c (backwards): dp[i] |= dp[i-c]. Base: dp[0] = 1.',
    complexity: { time: 'O(n × S)', space: 'O(S)' },
    inputFields: [
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [4, 2, 5, 2] }
    ],
    code: `function solve(dp, inputs) {
  const { coins } = inputs;
  const total = coins.reduce((a, b) => a + b, 0);
  
  dp[0] = 1;
  for (let i = 1; i <= total; i++) dp[i] = 0;
  
  for (const c of coins) {
    for (let i = total; i >= c; i--) {
      if (dp[i - c] === 1) {
        dp[i] = 1;
      }
    }
  }
  return dp;
}`
  }
];

export default csesProblems;
