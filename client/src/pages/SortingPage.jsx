import { useState, useRef, useEffect, useCallback } from 'react';
import CodeEditor from '../components/CodeEditor';
import InputPanel from '../components/InputPanel';
import StepControls from '../components/StepControls';
import SortingCanvas from '../components/SortingCanvas';
import sortingProblems from '../engine/sortingProblems';
import { createSortingTracer } from '../engine/sortingTracer';
import { useChallenges } from '../context/ChallengeContext';
import Challenge, { ChallengeButton, ChallengeSelector } from '../components/Challenge';
import { getChallengesByVisualizer } from '../data/challenges';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';

export default function SortingPage() {
  // Active problem state
  const [activeProblem, setActiveProblem] = useState('bubble-sort');
  const [code, setCode] = useState('');
  const [inputFields, setInputFields] = useState([]);
  const [inputValues, setInputValues] = useState({});

  // Visualization state
  const [trace, setTrace] = useState([]);
  const [array, setArray] = useState(null);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0, arrayAccesses: 0 });
  const [complexity, setComplexity] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [error, setError] = useState(null);

  // Challenge mode state
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const { recordAttempt, getVisualizerStats } = useChallenges();
  
  const challenges = getChallengesByVisualizer('sorting');
  const visualizerStats = getVisualizerStats('sorting', challenges.length);

  const playTimer = useRef(null);

  // Load problem when selected
  useEffect(() => {
    const problem = sortingProblems.find(p => p.id === activeProblem);
    if (problem) {
      setCode(problem.code);
      setInputFields(problem.inputFields);
      setComplexity(problem.complexity);
      
      // Set default input values
      const defaultValues = {};
      problem.inputFields.forEach(field => {
        defaultValues[field.name] = field.defaultValue;
      });
      setInputValues(defaultValues);
    }
    
    // Reset visualization
    setTrace([]);
    setArray(null);
    setStats({ comparisons: 0, swaps: 0, arrayAccesses: 0 });
    setCurrentStep(0);
    setIsPlaying(false);
    setError(null);
  }, [activeProblem]);

  // Parse input values to proper format
  const parseInputs = useCallback(() => {
    const parsed = {};
    
    Object.keys(inputValues).forEach(key => {
      const value = inputValues[key];
      const field = inputFields.find(f => f.name === key);
      
      if (field && field.type === 'array') {
        // Parse array from comma-separated values or array literal
        if (Array.isArray(value)) {
          parsed[key] = value;
        } else if (typeof value === 'string') {
          parsed[key] = value.split(',').map(v => Number(v.trim())).filter(n => !isNaN(n));
        }
      } else {
        parsed[key] = value;
      }
    });
    
    return parsed;
  }, [inputValues, inputFields]);

  // Run visualization
  const runVisualization = useCallback(() => {
    setError(null);
    setIsPlaying(false);

    try {
      const tracer = createSortingTracer();
      const inputs = parseInputs();
      
      // Execute sorting algorithm with tracing
      const result = tracer.execute(code, inputs);
      
      if (result.success) {
        setTrace(result.trace);
        setArray(result.array);
        setStats(result.stats);
        setCurrentStep(0);
        setError(null);
      } else {
        setError(result.error);
        setTrace([]);
        setArray(null);
      }
    } catch (err) {
      setError(`Execution error: ${err.message}`);
      setTrace([]);
      setArray(null);
    }
  }, [code, parseInputs]);

  // Playback logic
  useEffect(() => {
    if (isPlaying && currentStep < trace.length - 1) {
      playTimer.current = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, speed);
    } else if (currentStep >= trace.length - 1) {
      setIsPlaying(false);
    }

    return () => {
      if (playTimer.current) clearTimeout(playTimer.current);
    };
  }, [isPlaying, currentStep, trace.length, speed]);

  const handlePlay = () => {
    if (currentStep >= trace.length - 1) setCurrentStep(0);
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);

  const handleStepForward = () => {
    setIsPlaying(false);
    setCurrentStep(prev => Math.min(prev + 1, trace.length - 1));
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
    runVisualization();
  };

  // Visualizer keyboard shortcuts
  useKeyboardShortcuts({
    ' ': () => {
      // Space: Play/Pause
      if (trace.length > 0) {
        if (isPlaying) {
          handlePause();
        } else {
          handlePlay();
        }
      }
    },
    'ArrowRight': () => {
      // Right arrow: Step forward
      if (trace.length > 0) {
        handleStepForward();
      }
    },
    'ArrowLeft': () => {
      // Left arrow: Step backward
      if (trace.length > 0) {
        handleStepBack();
      }
    },
    'ArrowUp': () => {
      // Up arrow: Increase speed
      setSpeed(prev => Math.max(50, prev - 50));
    },
    'ArrowDown': () => {
      // Down arrow: Decrease speed
      setSpeed(prev => Math.min(1000, prev + 50));
    },
    'r': () => {
      // R: Reset
      if (trace.length > 0) {
        handleReset();
      }
    },
    'c': () => {
      // C: Challenge mode
      handleOpenChallengeSelector();
    }
  });

  // Challenge mode handlers
  const handleOpenChallengeSelector = () => {
    setShowChallengeSelector(true);
  };

  const handleSelectChallenge = (challenge) => {
    setCurrentChallenge(challenge);
    setShowChallengeSelector(false);
    setShowChallenge(true);
  };

  const handleChallengeComplete = (result) => {
    recordAttempt(result);
  };

  const handleCloseChallenge = () => {
    setShowChallenge(false);
    setCurrentChallenge(null);
  };

  const handleCloseChallengeSelector = () => {
    setShowChallengeSelector(false);
  };

  const currentProblem = sortingProblems.find(p => p.id === activeProblem);

  return (
    <div className="app-layout" id="sorting-page">
      {/* Sidebar */}
      <aside className="sidebar" id="sidebar">
        <div className="sidebar-header">
          <h2>Sorting Algorithms</h2>
        </div>
        <div className="sidebar-content">
          {sortingProblems.map((algorithm) => (
            <div
              key={algorithm.id}
              className={`problem-card ${activeProblem === algorithm.id ? 'active' : ''}`}
              onClick={() => setActiveProblem(algorithm.id)}
              id={`algorithm-${algorithm.id}`}
            >
              <span className="problem-title">{algorithm.title}</span>
              <div className="problem-meta">
                <span className={`badge badge-${algorithm.difficulty}`}>
                  {algorithm.difficulty}
                </span>
                {algorithm.category && (
                  <span className="problem-category">{algorithm.category}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <div className="main-content">
        {/* Editor + Input Section */}
        <div className="editor-section">
          <CodeEditor code={code} onChange={setCode} />
          <InputPanel
            inputFields={inputFields}
            values={inputValues}
            onChange={setInputValues}
          />
        </div>

        {/* Visualization Section */}
        <div className="viz-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <StepControls
              currentStep={currentStep}
              totalSteps={trace.length}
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
            <ChallengeButton 
              onClick={handleOpenChallengeSelector} 
              challengeCount={challenges.length}
            />
          </div>

          {error && (
            <div className="error-banner" id="error-banner">
              ⚠️ {error}
            </div>
          )}

          <div className="viz-canvas" id="viz-canvas">
            {currentProblem && trace.length === 0 && (
              <div className="dp-description animate-in">
                <h3>{currentProblem.title}</h3>
                <p>{currentProblem.description}</p>
                {currentProblem.approach && (
                  <div className="approach">
                    <strong>Approach:</strong> {currentProblem.approach}
                  </div>
                )}
              </div>
            )}

            {trace.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">📊</span>
                <h3>Ready to Sort</h3>
                <p>Click the <strong>Visualize</strong> button to run the sorting algorithm and see the array elements rearrange step by step.</p>
                <div className="info-box" style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <strong>💡 Tip:</strong> Watch how different sorting algorithms compare, swap, and rearrange elements.
                  <br />Select different algorithms from the sidebar to see various approaches.
                </div>
              </div>
            ) : (
              <SortingCanvas 
                trace={trace}
                currentStep={currentStep}
                stats={stats}
                complexity={complexity}
              />
            )}
          </div>
        </div>
      </div>

      {/* Challenge Modals */}
      {showChallengeSelector && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <ChallengeSelector
            visualizerName="sorting"
            onSelectChallenge={handleSelectChallenge}
            onClose={handleCloseChallengeSelector}
          />
        </div>
      )}

      {showChallenge && currentChallenge && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <Challenge
            visualizerName="sorting"
            challenge={currentChallenge}
            onComplete={handleChallengeComplete}
            onClose={handleCloseChallenge}
          />
        </div>
      )}
    </div>
  );
}
