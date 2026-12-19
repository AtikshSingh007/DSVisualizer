/**
 * Challenge System Usage Example
 * 
 * This file demonstrates how to integrate the challenge system
 * into visualizer pages.
 */

import { useState } from 'react';
import Challenge, { ChallengeButton, ChallengeSelector } from './Challenge';
import { useChallenges } from '../context/ChallengeContext';
import { getChallengesByVisualizer, getRandomChallenge } from '../data/challenges';

/**
 * Example: Basic Challenge Integration
 */
export function VisualizerPageWithChallenge({ visualizerName }) {
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const { recordAttempt, getVisualizerStats } = useChallenges();

  const challenges = getChallengesByVisualizer(visualizerName);
  const stats = getVisualizerStats(visualizerName, challenges.length);

  const handleChallengeComplete = (result) => {
    // Record the attempt in context
    recordAttempt(result);
    
    // Optional: Show notification or update UI
    console.log('Challenge completed:', result);
  };

  return (
    <div className="visualizer-page">
      {/* Add Challenge Button to Toolbar */}
      <div className="viz-toolbar">
        <ChallengeButton 
          onClick={() => setShowChallengeSelector(true)}
          challengeCount={challenges.length}
        />
        
        {/* Show completion stats */}
        {stats.completed > 0 && (
          <div className="challenge-stats">
            {stats.completed}/{stats.total} Completed
          </div>
        )}
      </div>

      {/* Your existing visualizer content */}
      <div className="viz-canvas">
        {/* Visualization goes here */}
      </div>

      {/* Challenge Selector Modal */}
      {showChallengeSelector && (
        <div className="challenge-container">
          <ChallengeSelector
            visualizerName={visualizerName}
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
          visualizerName={visualizerName}
          challenge={selectedChallenge}
          onComplete={handleChallengeComplete}
          onClose={() => setSelectedChallenge(null)}
        />
      )}
    </div>
  );
}

/**
 * Example: Quick Random Challenge
 */
export function QuickChallengeButton({ visualizerName }) {
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const { recordAttempt } = useChallenges();

  const handleQuickChallenge = () => {
    const challenge = getRandomChallenge(visualizerName);
    setSelectedChallenge(challenge);
  };

  return (
    <>
      <button className="btn" onClick={handleQuickChallenge}>
        🎲 Random Challenge
      </button>

      {selectedChallenge && (
        <Challenge
          visualizerName={visualizerName}
          challenge={selectedChallenge}
          onComplete={recordAttempt}
          onClose={() => setSelectedChallenge(null)}
        />
      )}
    </>
  );
}

/**
 * Example: Challenge Stats Dashboard
 */
export function ChallengeStatsWidget() {
  const { 
    getOverallStats, 
    getLevel, 
    getAchievements,
    streak 
  } = useChallenges();

  const stats = getOverallStats();
  const level = getLevel();
  const achievements = getAchievements();

  return (
    <div className="challenge-stats-widget glass-panel">
      <h3>Challenge Progress</h3>
      
      {/* Level Progress */}
      <div className="level-section">
        <div className="level-badge" style={{ background: level.color }}>
          Level {level.level} - {level.name}
        </div>
        <div className="level-progress-bar">
          <div 
            className="level-progress-fill" 
            style={{ width: `${level.progress}%` }}
          />
        </div>
        {level.nextLevelAt && (
          <p className="level-next">
            {level.nextLevelAt - stats.totalScore} points to Level {level.level + 1}
          </p>
        )}
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-value">{stats.totalScore}</div>
          <div className="stat-label">Total Points</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.totalCompleted}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{streak.current}</div>
          <div className="stat-label">Current Streak</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{streak.best}</div>
          <div className="stat-label">Best Streak</div>
        </div>
      </div>

      {/* Achievements */}
      {achievements.length > 0 && (
        <div className="achievements-section">
          <h4>Achievements</h4>
          <div className="achievements-grid">
            {achievements.map(achievement => (
              <div key={achievement.id} className="achievement-badge">
                <span className="achievement-icon">{achievement.icon}</span>
                <span className="achievement-name">{achievement.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Example: Integration with Navbar
 */
export function NavbarWithChallenges() {
  const { totalScore, streak } = useChallenges();
  const [showStats, setShowStats] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-brand">DS Visualizer</div>
      
      {/* ... other nav items ... */}
      
      {/* Challenge Score Display */}
      <div 
        className="navbar-challenge-score"
        onClick={() => setShowStats(!showStats)}
      >
        <span className="score-icon">🎯</span>
        <span className="score-value">{totalScore}</span>
        {streak.current > 0 && (
          <span className="streak-indicator">
            🔥 {streak.current}
          </span>
        )}
      </div>

      {/* Stats Dropdown */}
      {showStats && (
        <div className="stats-dropdown">
          <ChallengeStatsWidget />
        </div>
      )}
    </nav>
  );
}

/**
 * Example: Visualizer-Specific Challenge List
 */
export function VisualizerChallengeList({ visualizerName }) {
  const challenges = getChallengesByVisualizer(visualizerName);
  const { getChallengeProgress, isChallengeCompleted } = useChallenges();
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  return (
    <div className="visualizer-challenges">
      <h3>Available Challenges</h3>
      
      <div className="challenge-grid">
        {challenges.map(challenge => {
          const progress = getChallengeProgress(challenge.id);
          const isCompleted = isChallengeCompleted(challenge.id);

          return (
            <div 
              key={challenge.id}
              className={`challenge-card ${isCompleted ? 'completed' : ''}`}
              onClick={() => setSelectedChallenge(challenge)}
            >
              <div className="challenge-card-icon">
                {isCompleted ? '✓' : '🎯'}
              </div>
              <h4>{challenge.question}</h4>
              <div className="challenge-card-meta">
                <span className={`difficulty ${challenge.difficulty}`}>
                  {challenge.difficulty}
                </span>
                <span className="points">{challenge.points} pts</span>
              </div>
              {progress && (
                <div className="challenge-card-progress">
                  Attempts: {progress.attempts} | 
                  Best Score: {progress.score}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {selectedChallenge && (
        <Challenge
          visualizerName={visualizerName}
          challenge={selectedChallenge}
          onComplete={() => {/* handle completion */}}
          onClose={() => setSelectedChallenge(null)}
        />
      )}
    </div>
  );
}
