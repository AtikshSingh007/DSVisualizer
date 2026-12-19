import { createContext, useContext, useState, useEffect } from 'react';

/**
 * Challenge Context
 * Manages global challenge state, progress tracking, and scoring
 */

const ChallengeContext = createContext();

// Local storage keys
const STORAGE_KEYS = {
  PROGRESS: 'dsvisualizer_challenge_progress',
  SCORE: 'dsvisualizer_challenge_score',
  HISTORY: 'dsvisualizer_challenge_history',
  STREAKS: 'dsvisualizer_challenge_streaks',
};

export function ChallengeProvider({ children }) {
  // Challenge progress: { challengeId: { completed, score, attempts, lastAttempt } }
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    return saved ? JSON.parse(saved) : {};
  });

  // Total score
  const [totalScore, setTotalScore] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SCORE);
    return saved ? parseInt(saved) : 0;
  });

  // Challenge history (recent attempts)
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return saved ? JSON.parse(saved) : [];
  });

  // Streaks (consecutive correct answers)
  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STREAKS);
    return saved ? JSON.parse(saved) : { current: 0, best: 0 };
  });

  // Current active challenge
  const [activeChallenge, setActiveChallenge] = useState(null);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SCORE, totalScore.toString());
  }, [totalScore]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STREAKS, JSON.stringify(streak));
  }, [streak]);

  /**
   * Record a challenge attempt
   */
  const recordAttempt = (challengeResult) => {
    const { challengeId, userAnswer, correctAnswer, score, status, timestamp } = challengeResult;

    // Update progress
    setProgress(prev => ({
      ...prev,
      [challengeId]: {
        completed: status === 'perfect',
        score: Math.max(prev[challengeId]?.score || 0, score),
        attempts: (prev[challengeId]?.attempts || 0) + 1,
        lastAttempt: timestamp,
        status,
      },
    }));

    // Update total score
    setTotalScore(prev => prev + score);

    // Update history (keep last 20 attempts)
    setHistory(prev => {
      const newHistory = [
        {
          challengeId,
          userAnswer,
          correctAnswer,
          score,
          status,
          timestamp,
        },
        ...prev,
      ];
      return newHistory.slice(0, 20);
    });

    // Update streaks
    setStreak(prev => {
      if (status === 'perfect') {
        const newCurrent = prev.current + 1;
        return {
          current: newCurrent,
          best: Math.max(newCurrent, prev.best),
        };
      } else {
        return {
          current: 0,
          best: prev.best,
        };
      }
    });
  };

  /**
   * Get progress for a specific challenge
   */
  const getChallengeProgress = (challengeId) => {
    return progress[challengeId] || null;
  };

  /**
   * Check if challenge is completed
   */
  const isChallengeCompleted = (challengeId) => {
    return progress[challengeId]?.completed || false;
  };

  /**
   * Get completion stats for a visualizer
   */
  const getVisualizerStats = (visualizerName, totalChallenges) => {
    const visualizerProgress = Object.entries(progress).filter(([id]) =>
      id.startsWith(visualizerName.substring(0, 4))
    );

    const completed = visualizerProgress.filter(([_, data]) => data.completed).length;
    const attempted = visualizerProgress.length;
    const totalPoints = visualizerProgress.reduce((sum, [_, data]) => sum + data.score, 0);

    return {
      completed,
      attempted,
      total: totalChallenges,
      completionRate: totalChallenges > 0 ? (completed / totalChallenges) * 100 : 0,
      totalPoints,
    };
  };

  /**
   * Get overall stats
   */
  const getOverallStats = () => {
    const totalCompleted = Object.values(progress).filter(p => p.completed).length;
    const totalAttempted = Object.keys(progress).length;
    const averageScore = totalAttempted > 0 
      ? Object.values(progress).reduce((sum, p) => sum + p.score, 0) / totalAttempted 
      : 0;

    return {
      totalScore,
      totalCompleted,
      totalAttempted,
      averageScore: Math.round(averageScore),
      currentStreak: streak.current,
      bestStreak: streak.best,
    };
  };

  /**
   * Get recent history
   */
  const getRecentHistory = (limit = 10) => {
    return history.slice(0, limit);
  };

  /**
   * Reset all progress (with confirmation)
   */
  const resetProgress = () => {
    setProgress({});
    setTotalScore(0);
    setHistory([]);
    setStreak({ current: 0, best: 0 });
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.SCORE);
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    localStorage.removeItem(STORAGE_KEYS.STREAKS);
  };

  /**
   * Get achievement badges based on progress
   */
  const getAchievements = () => {
    const stats = getOverallStats();
    const achievements = [];

    // Score-based achievements
    if (stats.totalScore >= 100) achievements.push({ id: 'score-100', name: 'Century', icon: '💯' });
    if (stats.totalScore >= 500) achievements.push({ id: 'score-500', name: 'High Scorer', icon: '⭐' });
    if (stats.totalScore >= 1000) achievements.push({ id: 'score-1000', name: 'Legend', icon: '🏆' });

    // Completion-based achievements
    if (stats.totalCompleted >= 5) achievements.push({ id: 'complete-5', name: 'Beginner', icon: '🌱' });
    if (stats.totalCompleted >= 15) achievements.push({ id: 'complete-15', name: 'Intermediate', icon: '🚀' });
    if (stats.totalCompleted >= 30) achievements.push({ id: 'complete-30', name: 'Expert', icon: '⚡' });

    // Streak-based achievements
    if (streak.best >= 3) achievements.push({ id: 'streak-3', name: 'On Fire', icon: '🔥' });
    if (streak.best >= 10) achievements.push({ id: 'streak-10', name: 'Unstoppable', icon: '💥' });
    if (streak.best >= 20) achievements.push({ id: 'streak-20', name: 'Perfect Run', icon: '✨' });

    return achievements;
  };

  /**
   * Get level based on total score
   */
  const getLevel = () => {
    const levels = [
      { min: 0, max: 99, level: 1, name: 'Novice', color: '#34d399' },
      { min: 100, max: 299, level: 2, name: 'Learner', color: '#38bdf8' },
      { min: 300, max: 599, level: 3, name: 'Intermediate', color: '#8b5cf6' },
      { min: 600, max: 999, level: 4, name: 'Advanced', color: '#f472b6' },
      { min: 1000, max: Infinity, level: 5, name: 'Master', color: '#fbbf24' },
    ];

    const currentLevel = levels.find(l => totalScore >= l.min && totalScore <= l.max);
    const nextLevel = levels.find(l => l.level === currentLevel.level + 1);

    return {
      ...currentLevel,
      progress: nextLevel 
        ? ((totalScore - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100 
        : 100,
      nextLevelAt: nextLevel?.min || null,
    };
  };

  const value = {
    // State
    progress,
    totalScore,
    history,
    streak,
    activeChallenge,
    
    // Actions
    recordAttempt,
    setActiveChallenge,
    
    // Getters
    getChallengeProgress,
    isChallengeCompleted,
    getVisualizerStats,
    getOverallStats,
    getRecentHistory,
    getAchievements,
    getLevel,
    
    // Reset
    resetProgress,
  };

  return (
    <ChallengeContext.Provider value={value}>
      {children}
    </ChallengeContext.Provider>
  );
}

/**
 * Custom hook to use Challenge Context
 */
export function useChallenges() {
  const context = useContext(ChallengeContext);
  if (!context) {
    throw new Error('useChallenges must be used within a ChallengeProvider');
  }
  return context;
}

export default ChallengeContext;
