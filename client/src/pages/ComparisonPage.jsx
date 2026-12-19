import { useState, useRef, useEffect, useCallback } from 'react';
import SyncControls from '../components/SyncControls';
import SplitViewCanvas from '../components/SplitViewCanvas';
import ComparisonMetrics from '../components/ComparisonMetrics';
import sortingProblems from '../engine/sortingProblems';
import { createSortingTracer } from '../engine/sortingTracer';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';
import '../styles/ComparisonPage.css';

export default function ComparisonPage() {
  // Algorithm selection state
  const [leftAlgorithm, setLeftAlgorithm] = useState('bubble-sort');
  const [rightAlgorithm, setRightAlgorithm] = useState('quick-sort');
  
  // Shared input state
  const [inputArray, setInputArray] = useState([64, 34, 25, 12, 22, 11, 90]);
  const [inputString, setInputString] = useState('64, 34, 25, 12, 22, 11, 90');
  
  // Visualization state for left panel
  const [leftTrace, setLeftTrace] = useState([]);
  const [leftStats, setLeftStats] = useState({ comparisons: 0, swaps: 0, arrayAccesses: 0 });
  const [leftComplexity, setLeftComplexity] = useState(null);
  
  // Visualization state for right panel
  const [rightTrace, setRightTrace] = useState([]);
  const [rightStats, setRightStats] = useState({ comparisons: 0, swaps: 0, arrayAccesses: 0 });
  const [rightComplexity, setRightComplexity] = useState(null);
  
  // Shared playback state
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [syncMode, setSyncMode] = useState(true); // true = synchronized, false = independent
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const playTimer = useRef(null);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Only handle shortcuts if we have traces
      if (leftTrace.length === 0 && rightTrace.length === 0) return;
      
      // Prevent shortcuts if user is typing in input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch(e.key) {
        case ' ':
          e.preventDefault();
          if (isPlaying) {
            handlePause();
          } else {
            handlePlay();
          }
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleStepForward();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handleStepBack();
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          handleReset();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying, leftTrace.length, rightTrace.length, currentStep]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update complexity when algorithms change
  useEffect(() => {
    const leftProblem = sortingProblems.find(p => p.id === leftAlgorithm);
    const rightProblem = sortingProblems.find(p => p.id === rightAlgorithm);
    
    setLeftComplexity(leftProblem?.complexity || null);
    setRightComplexity(rightProblem?.complexity || null);
  }, [leftAlgorithm, rightAlgorithm]);

  // Parse input array string
  const parseInputArray = useCallback((str) => {
    try {
      const parsed = str.split(',').map(v => Number(v.trim())).filter(n => !isNaN(n));
      return parsed.length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }, []);

  // Handle input change
  const handleInputChange = (value) => {
    setInputString(value);
    const parsed = parseInputArray(value);
    if (parsed) {
      setInputArray(parsed);
    }
  };

  // Run both visualizations
  const runComparison = useCallback(() => {
    setError(null);
    setIsLoading(true);
    setIsPlaying(false);

    try {
      const leftProblem = sortingProblems.find(p => p.id === leftAlgorithm);
      const rightProblem = sortingProblems.find(p => p.id === rightAlgorithm);

      if (!leftProblem || !rightProblem) {
        setError('Invalid algorithm selection');
        setIsLoading(false);
        return;
      }

      if (!inputArray || inputArray.length === 0) {
        setError('Please provide a valid input array');
        setIsLoading(false);
        return;
      }

      // Warn if array is too large
      if (inputArray.length > 100) {
        setError('Warning: Large arrays may take longer to visualize. Consider using smaller arrays for better performance.');
      }

      // Execute left algorithm
      const leftTracer = createSortingTracer();
      const leftResult = leftTracer.execute(leftProblem.code, { arr: inputArray });

      if (!leftResult.success) {
        setError(`Left algorithm error: ${leftResult.error}`);
        setIsLoading(false);
        return;
      }

      // Execute right algorithm
      const rightTracer = createSortingTracer();
      const rightResult = rightTracer.execute(rightProblem.code, { arr: inputArray });

      if (!rightResult.success) {
        setError(`Right algorithm error: ${rightResult.error}`);
        setIsLoading(false);
        return;
      }

      // Set results
      setLeftTrace(leftResult.trace);
      setLeftStats(leftResult.stats);
      setRightTrace(rightResult.trace);
      setRightStats(rightResult.stats);
      setCurrentStep(0);
      
      // Clear error if warning was shown
      if (inputArray.length <= 100) {
        setError(null);
      }
    } catch (err) {
      setError(`Execution error: ${err.message}`);
      setLeftTrace([]);
      setRightTrace([]);
    } finally {
      setIsLoading(false);
    }
  }, [leftAlgorithm, rightAlgorithm, inputArray]);

  // Playback logic
  useEffect(() => {
    if (isPlaying) {
      const maxSteps = Math.max(leftTrace.length, rightTrace.length);
      
      if (currentStep < maxSteps - 1) {
        playTimer.current = setTimeout(() => {
          setCurrentStep(prev => prev + 1);
        }, speed);
      } else {
        setIsPlaying(false);
      }
    }

    return () => {
      if (playTimer.current) clearTimeout(playTimer.current);
    };
  }, [isPlaying, currentStep, leftTrace.length, rightTrace.length, speed]);

  const handlePlay = () => {
    const maxSteps = Math.max(leftTrace.length, rightTrace.length);
    if (currentStep >= maxSteps - 1) setCurrentStep(0);
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);

  const handleStepForward = () => {
    setIsPlaying(false);
    const maxSteps = Math.max(leftTrace.length, rightTrace.length);
    setCurrentStep(prev => Math.min(prev + 1, maxSteps - 1));
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const handleRunAll = () => {
    runComparison();
  };

  // Visualizer keyboard shortcuts
  useKeyboardShortcuts({
    ' ': () => {
      const maxSteps = Math.max(leftTrace.length, rightTrace.length);
      if (maxSteps > 0) {
        isPlaying ? handlePause() : handlePlay();
      }
    },
    'ArrowRight': () => {
      const maxSteps = Math.max(leftTrace.length, rightTrace.length);
      if (maxSteps > 0) handleStepForward();
    },
    'ArrowLeft': () => {
      const maxSteps = Math.max(leftTrace.length, rightTrace.length);
      if (maxSteps > 0) handleStepBack();
    },
    'ArrowUp': () => setSpeed(prev => Math.max(50, prev - 50)),
    'ArrowDown': () => setSpeed(prev => Math.min(1000, prev + 50)),
    'r': () => {
      const maxSteps = Math.max(leftTrace.length, rightTrace.length);
      if (maxSteps > 0) handleReset();
    }
  });

  // Get available algorithms (exclude custom)
  const availableAlgorithms = sortingProblems.filter(p => p.id !== 'custom-sort');

  const leftProblem = sortingProblems.find(p => p.id === leftAlgorithm);
  const rightProblem = sortingProblems.find(p => p.id === rightAlgorithm);

  const maxSteps = Math.max(leftTrace.length, rightTrace.length);

  return (
    <div className="comparison-page">
      {/* Header */}
      <div className="comparison-header">
        <h1>🔄 Algorithm Comparison</h1>
        <p>Compare two sorting algorithms side-by-side</p>
        
        {maxSteps === 0 && (
          <div className="info-panel">
            <div className="info-icon">💡</div>
            <div className="info-content">
              <strong>How to use:</strong>
              <ol>
                <li>Select two algorithms from the dropdowns below</li>
                <li>Enter an array of numbers (comma-separated)</li>
                <li>Click "Compare Algorithms" to visualize</li>
                <li>Use playback controls to step through the comparison</li>
              </ol>
              <div className="keyboard-shortcuts">
                <strong>Keyboard Shortcuts:</strong> 
                <span className="shortcut"><kbd>Space</kbd> Play/Pause</span>
                <span className="shortcut"><kbd>←→</kbd> Step</span>
                <span className="shortcut"><kbd>R</kbd> Reset</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="comparison-input-section">
        <div className="input-group">
          <label htmlFor="input-array">Input Array</label>
          <input
            id="input-array"
            type="text"
            value={inputString}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="e.g., 64, 34, 25, 12, 22, 11, 90"
            className="array-input"
          />
        </div>
        <button 
          onClick={runComparison} 
          className="run-comparison-btn"
          disabled={isLoading}
        >
          {isLoading ? 'Running...' : '▶ Compare Algorithms'}
        </button>
      </div>

      {/* Algorithm Selectors */}
      <div className="algorithm-selectors">
        <div className="selector-panel left-selector">
          <h3>Left Algorithm</h3>
          <select 
            value={leftAlgorithm} 
            onChange={(e) => setLeftAlgorithm(e.target.value)}
            className="algorithm-select"
          >
            {availableAlgorithms.map(algo => (
              <option key={algo.id} value={algo.id}>
                {algo.title}
              </option>
            ))}
          </select>
          {leftProblem && (
            <div className="algorithm-info">
              <span className={`difficulty-badge badge-${leftProblem.difficulty}`}>
                {leftProblem.difficulty}
              </span>
              <span className="category-badge">{leftProblem.category}</span>
            </div>
          )}
        </div>

        <div className="vs-divider">VS</div>

        <div className="selector-panel right-selector">
          <h3>Right Algorithm</h3>
          <select 
            value={rightAlgorithm} 
            onChange={(e) => setRightAlgorithm(e.target.value)}
            className="algorithm-select"
          >
            {availableAlgorithms.map(algo => (
              <option key={algo.id} value={algo.id}>
                {algo.title}
              </option>
            ))}
          </select>
          {rightProblem && (
            <div className="algorithm-info">
              <span className={`difficulty-badge badge-${rightProblem.difficulty}`}>
                {rightProblem.difficulty}
              </span>
              <span className="category-badge">{rightProblem.category}</span>
            </div>
          )}
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      {/* Synchronized Playback Controls */}
      {maxSteps > 0 && (
        <SyncControls
          currentStep={currentStep}
          maxSteps={maxSteps}
          isPlaying={isPlaying}
          speed={speed}
          syncMode={syncMode}
          onPlay={handlePlay}
          onPause={handlePause}
          onStepForward={handleStepForward}
          onStepBack={handleStepBack}
          onReset={handleReset}
          onSpeedChange={setSpeed}
          onSyncModeChange={setSyncMode}
          leftSteps={leftTrace.length}
          rightSteps={rightTrace.length}
        />
      )}

      {/* Split View Visualization */}
      <SplitViewCanvas
        leftTrace={leftTrace}
        rightTrace={rightTrace}
        currentStep={currentStep}
        leftStats={leftStats}
        rightStats={rightStats}
        leftComplexity={leftComplexity}
        rightComplexity={rightComplexity}
        leftTitle={leftProblem?.title}
        rightTitle={rightProblem?.title}
        syncScroll={syncMode}
      />

      {/* Comparison Metrics */}
      {leftTrace.length > 0 && rightTrace.length > 0 && (
        <ComparisonMetrics
          leftStats={leftStats}
          rightStats={rightStats}
          leftComplexity={leftComplexity}
          rightComplexity={rightComplexity}
          leftTitle={leftProblem?.title}
          rightTitle={rightProblem?.title}
          leftTrace={leftTrace}
          rightTrace={rightTrace}
        />
      )}
    </div>
  );
}
