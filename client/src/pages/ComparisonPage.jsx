import { useState, useRef, useEffect, useCallback } from 'react';
import StepControls from '../components/StepControls';
import SortingCanvas from '../components/SortingCanvas';
import sortingProblems from '../engine/sortingProblems';
import { createSortingTracer } from '../engine/sortingTracer';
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
      setError(null);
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

      {/* Playback Controls */}
      {maxSteps > 0 && (
        <div className="comparison-controls">
          <StepControls
            currentStep={currentStep}
            totalSteps={maxSteps}
            isPlaying={isPlaying}
            speed={speed}
            onPlay={handlePlay}
            onPause={handlePause}
            onStepForward={handleStepForward}
            onStepBack={handleStepBack}
            onReset={handleReset}
            onSpeedChange={setSpeed}
            onRunAll={handleRunAll}
          />
          
          <div className="sync-toggle">
            <label>
              <input
                type="checkbox"
                checked={syncMode}
                onChange={(e) => setSyncMode(e.target.checked)}
              />
              <span>Synchronized Playback</span>
            </label>
          </div>
        </div>
      )}

      {/* Split View Visualization */}
      <div className="split-view-container">
        <div className="split-panel left-panel">
          <div className="panel-header">
            <h3>{leftProblem?.title || 'Left Algorithm'}</h3>
          </div>
          <div className="panel-content">
            {leftTrace.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">📊</span>
                <h4>Ready to Compare</h4>
                <p>Click "Compare Algorithms" to visualize</p>
              </div>
            ) : (
              <SortingCanvas
                trace={leftTrace}
                currentStep={Math.min(currentStep, leftTrace.length - 1)}
                stats={leftStats}
                complexity={leftComplexity}
              />
            )}
          </div>
        </div>

        <div className="split-divider"></div>

        <div className="split-panel right-panel">
          <div className="panel-header">
            <h3>{rightProblem?.title || 'Right Algorithm'}</h3>
          </div>
          <div className="panel-content">
            {rightTrace.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">📊</span>
                <h4>Ready to Compare</h4>
                <p>Click "Compare Algorithms" to visualize</p>
              </div>
            ) : (
              <SortingCanvas
                trace={rightTrace}
                currentStep={Math.min(currentStep, rightTrace.length - 1)}
                stats={rightStats}
                complexity={rightComplexity}
              />
            )}
          </div>
        </div>
      </div>

      {/* Comparison Metrics */}
      {leftTrace.length > 0 && rightTrace.length > 0 && (
        <div className="comparison-metrics">
          <h3>Performance Comparison</h3>
          <div className="metrics-grid">
            <div className="metric-row">
              <div className="metric-label">Comparisons</div>
              <div className={`metric-value ${leftStats.comparisons < rightStats.comparisons ? 'winner' : ''}`}>
                {leftStats.comparisons}
              </div>
              <div className={`metric-value ${rightStats.comparisons < leftStats.comparisons ? 'winner' : ''}`}>
                {rightStats.comparisons}
              </div>
            </div>
            
            <div className="metric-row">
              <div className="metric-label">Swaps</div>
              <div className={`metric-value ${leftStats.swaps < rightStats.swaps ? 'winner' : ''}`}>
                {leftStats.swaps}
              </div>
              <div className={`metric-value ${rightStats.swaps < leftStats.swaps ? 'winner' : ''}`}>
                {rightStats.swaps}
              </div>
            </div>
            
            <div className="metric-row">
              <div className="metric-label">Array Accesses</div>
              <div className={`metric-value ${leftStats.arrayAccesses < rightStats.arrayAccesses ? 'winner' : ''}`}>
                {leftStats.arrayAccesses}
              </div>
              <div className={`metric-value ${rightStats.arrayAccesses < leftStats.arrayAccesses ? 'winner' : ''}`}>
                {rightStats.arrayAccesses}
              </div>
            </div>
            
            <div className="metric-row">
              <div className="metric-label">Total Steps</div>
              <div className={`metric-value ${leftTrace.length < rightTrace.length ? 'winner' : ''}`}>
                {leftTrace.length}
              </div>
              <div className={`metric-value ${rightTrace.length < leftTrace.length ? 'winner' : ''}`}>
                {rightTrace.length}
              </div>
            </div>
            
            <div className="metric-row complexity-row">
              <div className="metric-label">Time Complexity</div>
              <div className="metric-value complexity">
                {leftComplexity?.time || 'N/A'}
              </div>
              <div className="metric-value complexity">
                {rightComplexity?.time || 'N/A'}
              </div>
            </div>
            
            <div className="metric-row complexity-row">
              <div className="metric-label">Space Complexity</div>
              <div className="metric-value complexity">
                {leftComplexity?.space || 'N/A'}
              </div>
              <div className="metric-value complexity">
                {rightComplexity?.space || 'N/A'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
