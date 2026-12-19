# Challenge Runner System

## Overview

The Challenge Runner system enables operation count challenges by running algorithms with tracers and comparing predicted vs actual operation counts.

## Architecture

### Components

1. **challengeRunner.js** - Core utility that runs algorithms with tracers
2. **Challenge.jsx** - UI component that displays challenges and results
3. **challenges.js** - Challenge data with operation count challenges

### Flow

```
User predicts operations → Submit → Run algorithm with tracer → Compare → Award points
```

## Features

### 1. Algorithm Execution

- Runs algorithms using the existing tracer infrastructure
- Supports sorting algorithms (more visualizers can be added)
- Returns detailed operation counts (comparisons, swaps, array accesses)

### 2. Prediction Evaluation

- **Perfect Match**: Difference ≤ tolerance → Full points
- **Close Match**: Difference ≤ partialTolerance → Partial points  
- **Incorrect**: Difference > partialTolerance → 0 points

### 3. Visual Comparison

Shows:
- Predicted vs Actual operations (side-by-side)
- Difference in operations
- Accuracy percentage
- Detailed algorithm statistics

### 4. Tolerance System

Challenges define tolerance thresholds:
- `tolerance: 0` - Exact match required for full points
- `partialTolerance: 2` - Within 2 operations for partial points

## Usage

### For Sorting Algorithms

```javascript
import { runChallengeAlgorithm } from '../utils/challengeRunner';

const result = runChallengeAlgorithm(
  'sorting',           // visualizer type
  'bubble-sort',       // algorithm name
  [5, 2, 8, 1, 9]     // test input
);

// Result contains:
// - success: boolean
// - operations: number (primary metric)
// - comparisons: number
// - swaps: number
// - arrayAccesses: number
// - stats: { comparisons, swaps, arrayAccesses }
```

### Adding New Visualizer Support

To add support for other visualizers:

1. Import the tracer and problems:
```javascript
import { createGraphTracer } from '../engine/graphTracer.js';
import graphProblems from '../engine/graphProblems.js';
```

2. Create a runner function:
```javascript
export function runGraphAlgorithm(algorithmName, inputGraph) {
  // Find problem
  const problem = graphProblems.find(p => p.id === algorithmName);
  
  // Create tracer
  const tracer = createGraphTracer();
  
  // Prepare inputs
  const inputs = { graph: inputGraph };
  
  // Execute
  const result = tracer.execute(problem.code, inputs);
  
  // Return operation counts
  return {
    success: true,
    operations: result.stats.visits, // or appropriate metric
    // ... other stats
  };
}
```

3. Add to `runChallengeAlgorithm` switch statement

## Example Challenge

```javascript
{
  id: 'sort-operations-bubble',
  type: ChallengeType.OPERATION_COUNT,
  visualizer: 'sorting',
  algorithm: 'bubble-sort',
  difficulty: ChallengeDifficulty.MEDIUM,
  question: 'How many comparisons will Bubble Sort make on [5, 2, 8, 1, 9]?',
  testInput: [5, 2, 8, 1, 9],
  correctAnswer: 10,
  tolerance: 0,
  partialTolerance: 2,
  explanation: 'For n=5, Bubble Sort makes n×(n-1)/2 = 10 comparisons',
  points: 20,
  partialPoints: 10,
}
```

## Testing

The system automatically:
1. Runs the algorithm when user submits prediction
2. Shows loading state during execution
3. Displays comparison results with animations
4. Awards points based on accuracy

## UI Features

### Comparison Display

- Side-by-side cards showing predicted vs actual
- Animated arrow between values
- Color-coded borders (purple for prediction, green for actual)
- Difference and accuracy statistics

### Algorithm Statistics

Three-column grid showing:
- 🔍 Comparisons
- 🔄 Swaps
- 📊 Array Accesses

### Status Indicators

- 🎉 Perfect - Exact match
- 👍 Partial - Close match (partial credit)
- ❌ Incorrect - Too far off
- ⚠️ Error - Algorithm execution failed

## Future Enhancements

1. **More Visualizers**: Add graph, tree, DP algorithm runners
2. **Visualization Replay**: Show the actual trace after submission
3. **Leaderboard**: Track best predictions across users
4. **Hints System**: Provide formulas or hints for calculations
5. **Difficulty Scaling**: Adjust tolerance based on difficulty level
