# Challenge System Documentation

## Overview

The Challenge System adds interactive educational challenges to DSVisualizer, allowing users to test their understanding of algorithms through three types of challenges:

1. **Complexity Prediction** - Multiple choice questions about time/space complexity
2. **Operation Count** - Predict the number of operations an algorithm will perform
3. **Best/Worst Case** - Identify scenarios that create best/worst case performance

## Architecture

### Components

```
src/
├── data/
│   └── challenges.js           # Challenge data structure (35+ challenges)
├── context/
│   └── ChallengeContext.jsx    # State management, progress tracking, scoring
├── components/
│   ├── Challenge.jsx            # Main challenge component
│   ├── Challenge.css            # Challenge styling
│   ├── ChallengeSystem.example.jsx  # Integration examples
│   └── CHALLENGE_SYSTEM_README.md   # This file
```

### Data Structure

Each challenge has:
- `id`: Unique identifier (e.g., 'sort-complexity-bubble')
- `type`: complexity-prediction | operation-count | best-worst-case
- `visualizer`: Target visualizer (sorting, graph, tree, etc.)
- `algorithm`: Specific algorithm
- `difficulty`: easy | medium | hard
- `question`: Challenge question text
- `options`: Multiple choice options (for MC challenges)
- `correctAnswer`: The correct answer
- `explanation`: Detailed explanation shown after answering
- `hints`: Array of hints (shown one at a time)
- `points`: Points awarded for correct answer

## Usage

### 1. Setup Context Provider

Wrap your app with the `ChallengeProvider`:

```jsx
import { ChallengeProvider } from './context/ChallengeContext';

function App() {
  return (
    <ChallengeProvider>
      <YourApp />
    </ChallengeProvider>
  );
}
```

### 2. Add Challenge Button to Visualizer

```jsx
import { useState } from 'react';
import { ChallengeButton, ChallengeSelector } from './components/Challenge';
import { getChallengesByVisualizer } from './data/challenges';

function SortingPage() {
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  
  const challenges = getChallengesByVisualizer('sorting');

  return (
    <div>
      <div className="viz-toolbar">
        <ChallengeButton 
          onClick={() => setShowChallengeSelector(true)}
          challengeCount={challenges.length}
        />
      </div>

      {/* Challenge Selector Modal */}
      {showChallengeSelector && (
        <div className="challenge-container">
          <ChallengeSelector
            visualizerName="sorting"
            onSelectChallenge={(challenge) => {
              setSelectedChallenge(challenge);
              setShowChallengeSelector(false);
            }}
            onClose={() => setShowChallengeSelector(false)}
          />
        </div>
      )}

      {/* Challenge Modal */}
      {selectedChallenge && (
        <Challenge
          visualizerName="sorting"
          challenge={selectedChallenge}
          onComplete={(result) => {
            console.log('Challenge completed:', result);
            // Result contains: challengeId, score, status, etc.
          }}
          onClose={() => setSelectedChallenge(null)}
        />
      )}
    </div>
  );
}
```

### 3. Access Challenge Context

Use the `useChallenges` hook to access progress and stats:

```jsx
import { useChallenges } from './context/ChallengeContext';

function StatsComponent() {
  const { 
    totalScore, 
    getOverallStats, 
    getLevel,
    streak 
  } = useChallenges();

  const stats = getOverallStats();
  const level = getLevel();

  return (
    <div>
      <p>Total Score: {totalScore}</p>
      <p>Level: {level.level} - {level.name}</p>
      <p>Current Streak: {streak.current} 🔥</p>
      <p>Challenges Completed: {stats.totalCompleted}</p>
    </div>
  );
}
```

## Features

### Scoring System

Points are awarded based on difficulty:
- **Easy**: 10 points (perfect), 5 points (partial)
- **Medium**: 20 points (perfect), 10 points (partial)
- **Hard**: 30 points (perfect), 15 points (partial)

For **Operation Count** challenges, partial points are awarded if the answer is within the tolerance range.

### Progress Tracking

The system tracks:
- Challenge completion status
- Best score per challenge
- Number of attempts per challenge
- Total points earned
- Current and best streaks
- Recent challenge history (last 20 attempts)

All data is persisted in `localStorage`.

### Leveling System

Users progress through 5 levels:
1. **Novice** (0-99 points) 🌱
2. **Learner** (100-299 points) 💧
3. **Intermediate** (300-599 points) 🚀
4. **Advanced** (600-999 points) ⚡
5. **Master** (1000+ points) 🏆

### Achievements

Unlockable achievements include:
- **Score-based**: Century (100 pts), High Scorer (500 pts), Legend (1000 pts)
- **Completion-based**: Beginner (5), Intermediate (15), Expert (30)
- **Streak-based**: On Fire (3), Unstoppable (10), Perfect Run (20)

### Hints System

Challenges can have multiple hints that are revealed one at a time. Hints help guide users without directly giving away the answer.

## Available Challenges

### Sorting (4 challenges)
- Bubble Sort complexity (Easy)
- Bubble Sort operation count (Medium)
- Quick Sort worst case (Medium)
- Merge Sort complexity (Easy)

### Graph (2 challenges)
- BFS complexity (Medium)
- Dijkstra's worst case (Hard)

### Tree (3 challenges)
- BST search complexity (Easy)
- BST worst case insertion (Medium)
- AVL rotation complexity (Medium)

### Dynamic Programming (2 challenges)
- Fibonacci with memoization (Medium)
- Coin change operation count (Hard)

### Linked List (2 challenges)
- Insert at head complexity (Easy)
- Search worst case (Easy)

### Stack/Queue (2 challenges)
- Stack push complexity (Easy)
- Queue implementation comparison (Medium)

**Total: 15 challenges across 6 visualizers**

## Adding New Challenges

To add a new challenge, edit `src/data/challenges.js`:

```javascript
{
  id: 'unique-challenge-id',
  type: ChallengeType.COMPLEXITY_PREDICTION,
  visualizer: 'sorting',
  algorithm: 'bubble-sort',
  difficulty: ChallengeDifficulty.EASY,
  question: 'Your question here?',
  options: [
    { value: 'O(n)', label: 'O(n) - Linear' },
    { value: 'O(n²)', label: 'O(n²) - Quadratic' },
  ],
  correctAnswer: 'O(n²)',
  explanation: 'Detailed explanation here...',
  hints: ['Hint 1', 'Hint 2'],
  points: SCORING.easy.perfect,
}
```

## Styling

The challenge system uses the existing midnight amethyst theme with glass morphism effects. All styling is in `Challenge.css` and follows the design patterns from `index.css`.

Key CSS classes:
- `.challenge-container` - Full-screen overlay
- `.challenge-modal` - Main modal with glass effect
- `.challenge-option` - Multiple choice option
- `.challenge-result` - Result feedback (success/partial/incorrect)
- `.hint-box` - Hint display
- `.challenge-selector` - Challenge selection modal

## API Reference

### Context Methods

```javascript
const {
  // State
  progress,              // Object: challenge progress data
  totalScore,            // Number: total points earned
  history,               // Array: recent attempts
  streak,                // Object: { current, best }
  activeChallenge,       // Object: currently active challenge

  // Actions
  recordAttempt,         // Function: (result) => void
  setActiveChallenge,    // Function: (challenge) => void

  // Getters
  getChallengeProgress,  // Function: (id) => progress
  isChallengeCompleted,  // Function: (id) => boolean
  getVisualizerStats,    // Function: (name, total) => stats
  getOverallStats,       // Function: () => stats
  getRecentHistory,      // Function: (limit) => array
  getAchievements,       // Function: () => array
  getLevel,              // Function: () => level

  // Reset
  resetProgress,         // Function: () => void
} = useChallenges();
```

### Data Functions

```javascript
import {
  getChallengesByVisualizer,  // (name) => array
  getChallengeById,           // (id) => challenge
  getChallengesByDifficulty,  // (name, difficulty) => array
  getChallengesByType,        // (name, type) => array
  getRandomChallenge,         // (name) => challenge
  calculateScore,             // (challenge, answer, actual) => result
} from './data/challenges';
```

## Integration Checklist

- [ ] Wrap app with `ChallengeProvider`
- [ ] Add `ChallengeButton` to visualizer toolbar
- [ ] Implement challenge modal state management
- [ ] Handle `onComplete` callback
- [ ] Display progress/stats (optional)
- [ ] Test all three challenge types
- [ ] Verify localStorage persistence

## Future Enhancements

Potential additions:
- Timed challenges (bonus points for speed)
- Multiplayer challenge mode
- Challenge of the day
- Leaderboards
- Custom challenge creation
- Challenge packs/themes
- Integration with visualization (auto-run after operation count)
- Challenge recommendations based on user performance
- Export/share challenge results

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (requires webkit prefix for backdrop-filter)
- Mobile: Responsive design included

## Accessibility

- Keyboard navigation supported
- Focus indicators on interactive elements
- ARIA labels for screen readers
- Color contrast meets WCAG AA standards
- Clear visual feedback for all states

---

**Version**: 1.0.0  
**Last Updated**: Task 5.1 Implementation  
**Maintainer**: DSVisualizer Team
