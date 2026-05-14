// In-memory CSES DP problem definitions
// These serve as fallback when MongoDB is not available

const csesProblems = [
  {
    title: 'Dice Combinations',
    slug: 'dice-combinations',
    description: 'Your task is to count the number of ways to construct sum n by throwing a dice one or more times. Each throw produces an outcome between 1 and 6.',
    category: 'dp',
    difficulty: 'easy',
    dpType: '1d',
    solutionApproach: 'dp[i] = sum of dp[i-1] through dp[i-6]. Base case: dp[0] = 1.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    inputFields: [
      { name: 'n', label: 'Target Sum (n)', type: 'number', defaultValue: 10, description: 'The target sum to reach' }
    ],
    starterCode: `function solve(dp, inputs) {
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
    title: 'Minimizing Coins',
    slug: 'minimizing-coins',
    description: 'Consider a money system consisting of n coins. Each coin has a positive integer value. Your task is to produce a sum of money x using the available coins in such a way that the number of coins is minimized.',
    category: 'dp',
    difficulty: 'easy',
    dpType: '1d',
    solutionApproach: 'dp[i] = min(dp[i - c] + 1) for each coin c. Base case: dp[0] = 0, rest = Infinity.',
    timeComplexity: 'O(n * x)',
    spaceComplexity: 'O(x)',
    inputFields: [
      { name: 'target', label: 'Target Sum', type: 'number', defaultValue: 11, description: 'The sum to produce' },
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [1, 5, 7], description: 'Available coin denominations' }
    ],
    starterCode: `function solve(dp, inputs) {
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
    title: 'Coin Combinations I',
    slug: 'coin-combinations-1',
    description: 'Consider a money system consisting of n coins. Each coin has a positive integer value. Your task is to calculate the number of distinct ways you can produce a money sum x using the available coins. You may use each coin any number of times.',
    category: 'dp',
    difficulty: 'easy',
    dpType: '1d',
    solutionApproach: 'dp[i] += dp[i - c] for each coin c (order matters). Base case: dp[0] = 1.',
    timeComplexity: 'O(n * x)',
    spaceComplexity: 'O(x)',
    inputFields: [
      { name: 'target', label: 'Target Sum', type: 'number', defaultValue: 9, description: 'The target sum' },
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [2, 3, 5], description: 'Available coin values' }
    ],
    starterCode: `function solve(dp, inputs) {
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
    title: 'Coin Combinations II',
    slug: 'coin-combinations-2',
    description: 'Consider a money system consisting of n coins. Your task is to calculate the number of distinct ordered ways you can produce a money sum x. Each coin can be used any number of times, but the order does not matter.',
    category: 'dp',
    difficulty: 'medium',
    dpType: '1d',
    solutionApproach: 'Iterate coins in the outer loop and target in the inner loop to avoid counting permutations. dp[i] += dp[i - c]. Base case: dp[0] = 1.',
    timeComplexity: 'O(n * x)',
    spaceComplexity: 'O(x)',
    inputFields: [
      { name: 'target', label: 'Target Sum', type: 'number', defaultValue: 9, description: 'The target sum' },
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [2, 3, 5], description: 'Available coin values' }
    ],
    starterCode: `function solve(dp, inputs) {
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
    title: 'Removing Digits',
    slug: 'removing-digits',
    description: 'Given an integer n, on each step you may subtract one of the digits of the number from itself. How many steps are needed to make the number equal to 0?',
    category: 'dp',
    difficulty: 'easy',
    dpType: '1d',
    solutionApproach: 'dp[i] = min(dp[i - d] + 1) for each digit d in the decimal representation of i. Base case: dp[0] = 0.',
    timeComplexity: 'O(n * digits)',
    spaceComplexity: 'O(n)',
    inputFields: [
      { name: 'n', label: 'Number (n)', type: 'number', defaultValue: 27, description: 'The starting number' }
    ],
    starterCode: `function solve(dp, inputs) {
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
    title: 'Grid Paths',
    slug: 'grid-paths',
    description: 'Consider an n x n grid whose squares may have traps. It is not allowed to move to a square with a trap. Your task is to calculate the number of paths from the upper-left square to the lower-right square, moving only right or down.',
    category: 'dp',
    difficulty: 'medium',
    dpType: '2d',
    solutionApproach: 'dp[i][j] = dp[i-1][j] + dp[i][j-1] if grid[i][j] is not a trap. Base case: dp[0][0] = 1 if not a trap.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²)',
    inputFields: [
      { name: 'n', label: 'Grid Size (n)', type: 'number', defaultValue: 4, description: 'Size of the n×n grid' },
      { name: 'traps', label: 'Trap Positions', type: 'array', defaultValue: [[1,2],[2,1]], description: 'Array of [row,col] trap positions (0-indexed)' }
    ],
    starterCode: `function solve(dp, inputs) {
  const { n, traps } = inputs;
  const trapSet = new Set(traps.map(t => t[0] + ',' + t[1]));
  
  // Initialize 2D dp array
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
    title: 'Edit Distance',
    slug: 'edit-distance',
    description: 'The edit distance (Levenshtein distance) between two strings is the minimum number of operations required to transform one string into the other. The allowed operations are: insert a character, delete a character, and replace a character.',
    category: 'dp',
    difficulty: 'medium',
    dpType: '2d',
    solutionApproach: 'dp[i][j] = min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1] + (s1[i]!=s2[j])). Base cases: dp[i][0]=i, dp[0][j]=j.',
    timeComplexity: 'O(n * m)',
    spaceComplexity: 'O(n * m)',
    inputFields: [
      { name: 'str1', label: 'String 1', type: 'string', defaultValue: 'LOVE', description: 'First string' },
      { name: 'str2', label: 'String 2', type: 'string', defaultValue: 'MOVIE', description: 'Second string' }
    ],
    starterCode: `function solve(dp, inputs) {
  const { str1, str2 } = inputs;
  const n = str1.length, m = str2.length;
  
  for (let i = 0; i <= n; i++) {
    dp[i] = [];
    for (let j = 0; j <= m; j++) {
      dp[i][j] = 0;
    }
  }
  
  // Base cases
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (str1[i-1] === str2[j-1]) {
        dp[i][j] = dp[i-1][j-1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i-1][j],    // delete
          dp[i][j-1],    // insert
          dp[i-1][j-1]   // replace
        );
      }
    }
  }
  return dp;
}`
  },
  {
    title: 'Book Shop',
    slug: 'book-shop',
    description: 'You are in a book shop which sells n different books. You know the price and number of pages of each book. You have a total budget of x. What is the maximum number of pages you can buy?',
    category: 'dp',
    difficulty: 'medium',
    dpType: '2d',
    solutionApproach: '0/1 Knapsack: dp[i][j] = max(dp[i-1][j], dp[i-1][j-price[i]] + pages[i]). Base case: dp[0][j] = 0.',
    timeComplexity: 'O(n * x)',
    spaceComplexity: 'O(n * x)',
    inputFields: [
      { name: 'budget', label: 'Budget', type: 'number', defaultValue: 10, description: 'Total budget' },
      { name: 'prices', label: 'Prices', type: 'array', defaultValue: [4, 8, 5, 3], description: 'Price of each book' },
      { name: 'pages', label: 'Pages', type: 'array', defaultValue: [5, 12, 8, 1], description: 'Pages in each book' }
    ],
    starterCode: `function solve(dp, inputs) {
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
      dp[i][j] = dp[i-1][j]; // don't take book i
      if (j >= prices[i-1]) {
        dp[i][j] = Math.max(dp[i][j], dp[i-1][j - prices[i-1]] + pages[i-1]);
      }
    }
  }
  return dp;
}`
  },
  {
    title: 'Longest Increasing Subsequence',
    slug: 'longest-increasing-subsequence',
    description: 'Given an array of n integers, find the length of the longest strictly increasing subsequence.',
    category: 'dp',
    difficulty: 'medium',
    dpType: '1d',
    solutionApproach: 'dp[i] = max(dp[j] + 1) for all j < i where arr[j] < arr[i]. Base case: dp[i] = 1 for all i.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    inputFields: [
      { name: 'arr', label: 'Array', type: 'array', defaultValue: [6, 2, 5, 1, 7, 4, 8, 3], description: 'Input array of integers' }
    ],
    starterCode: `function solve(dp, inputs) {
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
    title: 'Money Sums',
    slug: 'money-sums',
    description: 'You have n coins with certain values. Your task is to find all money sums you can create using these coins. Each coin can be used at most once.',
    category: 'dp',
    difficulty: 'medium',
    dpType: '1d',
    solutionApproach: 'Subset sum DP. dp[i] = true if sum i is achievable. For each coin c (iterate backwards): dp[i] |= dp[i-c]. Base case: dp[0] = true.',
    timeComplexity: 'O(n * S)',
    spaceComplexity: 'O(S)',
    inputFields: [
      { name: 'coins', label: 'Coin Values', type: 'array', defaultValue: [4, 2, 5, 2], description: 'Available coins (each used at most once)' }
    ],
    starterCode: `function solve(dp, inputs) {
  const { coins } = inputs;
  const total = coins.reduce((a, b) => a + b, 0);
  
  dp[0] = 1;  // 1 = achievable, 0 = not
  for (let i = 1; i <= total; i++) dp[i] = 0;
  
  for (const c of coins) {
    // Iterate backwards to avoid using same coin twice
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

module.exports = { csesProblems };
