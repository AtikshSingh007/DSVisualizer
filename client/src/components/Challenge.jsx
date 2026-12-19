import { useState, useEffect } from 'react';
import './Challenge.css';
import { 
  ChallengeType, 
  calculateScore, 
  getChallengesByVisualizer 
} from '../data/challenges';

/**
 * Challenge Component
 * Displays interactive challenges for algorithm learning
 * Supports: complexity prediction, operation count, best/worst case scenarios
 */
export default function Challenge({ 
  visualizerName, 
  challenge, 
  onComplete, 
  onClose 
}) {
  const [userAnswer, setUserAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [runVisualization, setRunVisualization] = useState(false);

  useEffect(() => {
    // Reset state when challenge changes
    setUserAnswer('');
    setSubmitted(false);
    setResult(null);
    setShowHint(false);
    setCurrentHintIndex(0);
    setRunVisualization(false);
  }, [challenge]);

  if (!challenge) {
    return (
      <div className="challenge-container">
        <div className="challenge-empty">
          <div className="empty-icon">🎯</div>
          <h3>No Challenge Available</h3>
          <p>Select a visualizer to see available challenges.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    if (!userAnswer) return;

    // Calculate score
    const scoreResult = calculateScore(challenge, userAnswer);
    setResult(scoreResult);
    setSubmitted(true);

    // For operation count challenges, trigger visualization
    if (challenge.type === ChallengeType.OPERATION_COUNT) {
      setRunVisualization(true);
    }

    // Call onComplete callback with results
    if (onComplete) {
      onComplete({
        challengeId: challenge.id,
        userAnswer,
        correctAnswer: challenge.correctAnswer,
        score: scoreResult.score,
        status: scoreResult.status,
        timestamp: new Date().toISOString(),
      });
    }
  };

  const handleTryAgain = () => {
    setUserAnswer('');
    setSubmitted(false);
    setResult(null);
    setShowHint(false);
    setCurrentHintIndex(0);
    setRunVisualization(false);
  };

  const handleShowHint = () => {
    if (currentHintIndex < challenge.hints.length - 1) {
      setCurrentHintIndex(prev => prev + 1);
    }
    setShowHint(true);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'var(--accent-success)';
      case 'medium': return 'var(--accent-warning)';
      case 'hard': return 'var(--accent-secondary)';
      default: return 'var(--accent-primary)';
    }
  };

  const renderQuestionInput = () => {
    if (challenge.type === ChallengeType.OPERATION_COUNT) {
      return (
        <div className="challenge-input-group">
          <label htmlFor="answer-input">Your Prediction</label>
          <input
            id="answer-input"
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(parseInt(e.target.value) || '')}
            placeholder="Enter number of operations"
            disabled={submitted}
            className="challenge-number-input"
            autoFocus
          />
        </div>
      );
    } else {
      // Multiple choice for complexity and best/worst case
      return (
        <div className="challenge-options">
          {challenge.options.map((option, index) => (
            <label
              key={index}
              className={`challenge-option ${
                userAnswer === option.value ? 'selected' : ''
              } ${
                submitted && option.value === challenge.correctAnswer 
                  ? 'correct' 
                  : submitted && userAnswer === option.value 
                  ? 'incorrect' 
                  : ''
              }`}
            >
              <input
                type="radio"
                name="challenge-answer"
                value={option.value}
                checked={userAnswer === option.value}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={submitted}
              />
              <span className="option-label">{option.label}</span>
              {submitted && option.value === challenge.correctAnswer && (
                <span className="option-icon">✓</span>
              )}
              {submitted && userAnswer === option.value && option.value !== challenge.correctAnswer && (
                <span className="option-icon incorrect-icon">✗</span>
              )}
            </label>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="challenge-container">
      <div className="challenge-modal">
        {/* Header */}
        <div className="challenge-header">
          <div className="challenge-header-left">
            <div className="challenge-icon">🎯</div>
            <div className="challenge-title-group">
              <h2>Challenge Mode</h2>
              <div className="challenge-meta">
                <span 
                  className="challenge-difficulty"
                  style={{ color: getDifficultyColor(challenge.difficulty) }}
                >
                  {challenge.difficulty.toUpperCase()}
                </span>
                <span className="challenge-type-badge">
                  {challenge.type === ChallengeType.COMPLEXITY_PREDICTION && '⏱️ Complexity'}
                  {challenge.type === ChallengeType.OPERATION_COUNT && '🔢 Operations'}
                  {challenge.type === ChallengeType.BEST_WORST_CASE && '📊 Scenarios'}
                </span>
              </div>
            </div>
          </div>
          <button className="challenge-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Question */}
        <div className="challenge-question-section">
          <h3 className="challenge-question">{challenge.question}</h3>
          {challenge.testInput && (
            <div className="challenge-test-input">
              <span className="test-input-label">Test Input:</span>
              <code>{JSON.stringify(challenge.testInput)}</code>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="challenge-input-section">
          {renderQuestionInput()}
        </div>

        {/* Hints */}
        {challenge.hints && challenge.hints.length > 0 && !submitted && (
          <div className="challenge-hints">
            {!showHint ? (
              <button className="btn-hint" onClick={handleShowHint}>
                💡 Show Hint
              </button>
            ) : (
              <div className="hint-box">
                <div className="hint-icon">💡</div>
                <div className="hint-content">
                  {challenge.hints.slice(0, currentHintIndex + 1).map((hint, idx) => (
                    <p key={idx} className="hint-text">{hint}</p>
                  ))}
                  {currentHintIndex < challenge.hints.length - 1 && (
                    <button className="btn-hint-more" onClick={handleShowHint}>
                      Show another hint
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Result */}
        {submitted && result && (
          <div className={`challenge-result ${result.status}`}>
            <div className="result-header">
              <div className="result-icon">
                {result.status === 'perfect' && '🎉'}
                {result.status === 'partial' && '👍'}
                {result.status === 'incorrect' && '❌'}
              </div>
              <div className="result-info">
                <h4>{result.message}</h4>
                <p className="result-points">
                  +{result.score} points
                </p>
              </div>
            </div>

            {/* Explanation */}
            <div className="challenge-explanation">
              <h5>Explanation</h5>
              <p>{challenge.explanation}</p>
            </div>

            {/* Run Visualization Button for Operation Count */}
            {challenge.type === ChallengeType.OPERATION_COUNT && (
              <div className="challenge-viz-action">
                <button className="btn btn-primary" onClick={() => alert('Visualization integration coming soon!')}>
                  ▶️ Run Visualization to Verify
                </button>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="challenge-actions">
          {!submitted ? (
            <>
              <button 
                className="btn btn-secondary" 
                onClick={onClose}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleSubmit}
                disabled={!userAnswer}
              >
                Submit Answer
              </button>
            </>
          ) : (
            <>
              <button 
                className="btn btn-secondary" 
                onClick={onClose}
              >
                Close
              </button>
              <button 
                className="btn" 
                onClick={handleTryAgain}
              >
                Try Again
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * ChallengeButton Component
 * Trigger button to open challenge mode
 */
export function ChallengeButton({ onClick, challengeCount = 0 }) {
  return (
    <button className="btn challenge-trigger-btn" onClick={onClick}>
      <span className="challenge-btn-icon">🎯</span>
      <span>Challenge Mode</span>
      {challengeCount > 0 && (
        <span className="challenge-count-badge">{challengeCount}</span>
      )}
    </button>
  );
}

/**
 * ChallengeSelector Component
 * Shows available challenges for selection
 */
export function ChallengeSelector({ visualizerName, onSelectChallenge, onClose }) {
  const challenges = getChallengesByVisualizer(visualizerName);
  
  if (challenges.length === 0) {
    return (
      <div className="challenge-selector">
        <div className="challenge-empty">
          <div className="empty-icon">🎯</div>
          <h3>No Challenges Available</h3>
          <p>Challenges for this visualizer are coming soon!</p>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="challenge-selector">
      <div className="challenge-selector-header">
        <h2>Select a Challenge</h2>
        <button className="challenge-close-btn" onClick={onClose}>✕</button>
      </div>
      
      <div className="challenge-list">
        {challenges.map((challenge, index) => (
          <div
            key={challenge.id}
            className="challenge-list-item"
            onClick={() => onSelectChallenge(challenge)}
          >
            <div className="challenge-item-icon">
              {challenge.type === ChallengeType.COMPLEXITY_PREDICTION && '⏱️'}
              {challenge.type === ChallengeType.OPERATION_COUNT && '🔢'}
              {challenge.type === ChallengeType.BEST_WORST_CASE && '📊'}
            </div>
            <div className="challenge-item-content">
              <h4>{challenge.question}</h4>
              <div className="challenge-item-meta">
                <span className={`difficulty-badge ${challenge.difficulty}`}>
                  {challenge.difficulty}
                </span>
                <span className="points-badge">
                  {challenge.points} pts
                </span>
              </div>
            </div>
            <div className="challenge-item-arrow">→</div>
          </div>
        ))}
      </div>

      <div className="challenge-selector-actions">
        <button className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
            onSelectChallenge(randomChallenge);
          }}
        >
          🎲 Random Challenge
        </button>
      </div>
    </div>
  );
}
