import { useState, useRef, useEffect, useCallback } from 'react';
import CodeEditor from '../components/CodeEditor';
import InputPanel from '../components/InputPanel';
import StepControls from '../components/StepControls';
import StackQueueCanvas from '../components/StackQueueCanvas';
import { createStackQueueTracer } from '../engine/stackQueueTracer';
import stackQueueProblems from '../engine/stackQueueProblems';
import { useChallenges } from '../context/ChallengeContext';
import Challenge, { ChallengeButton, ChallengeSelector } from '../components/Challenge';
import { getChallengesByVisualizer } from '../data/challenges';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';

// Custom code starter templates for each data structure type
// Helper to parse input arrays from strings
const parseInputValue = (field, value) => {
  if (field.type === 'array') {
    if (typeof value === 'string') {
      return value.split(',').map(v => {
        const trimmed = v.trim();
        const num = Number(trimmed);
        return isNaN(num) ? trimmed : num;
      });
    }
    return value;
  }
  if (field.type === 'number') {
    return Number(value);
  }
  return value;
};

export default function StackQueuePage() {
  // Data structure type selector
  const [activeStructure, setActiveStructure] = useState('stack');
  const [activeProblem, setActiveProblem] = useState(null);
  const [activeTab, setActiveTab] = useState('problems'); // 'structures' or 'problems'
  
  // Editor state
  const [code, setCode] = useState('');
  const [inputFields, setInputFields] = useState([]);
  const [inputValues, setInputValues] = useState({});

  // Visualization state
  const [trace, setTrace] = useState([]);
  const [structure, setStructure] = useState(null);
  const [structureType, setStructureType] = useState('stack');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  // Challenge mode state
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const { recordAttempt, getVisualizerStats } = useChallenges();
  
  const challenges = getChallengesByVisualizer('stackQueue');
  const visualizerStats = getVisualizerStats('stackQueue', challenges.length);

  const playTimer = useRef(null);

  // Load problem when selected
  useEffect(() => {
    if (!activeProblem) return;
    
    const problem = stackQueueProblems.find(p => p.id === activeProblem);
    if (!problem) return;

    setCode(problem.code);
    setInputFields(problem.inputFields);
    setStructureType(problem.structureType || 'stack');
    setActiveStructure(problem.structureType || 'stack');
    
    const defaults = {};
    problem.inputFields.forEach(f => defaults[f.name] = f.defaultValue);
    setInputValues(defaults);
    
    // Reset visualization
    setTrace([]);
    setStructure(null);
    setCurrentStep(0);
    setIsPlaying(false);
    setError(null);
    setResult(null);
  }, [activeProblem]);

  // Run visualization with tracer
  const runVisualization = useCallback(() => {
    setError(null);
    setResult(null);
    setIsPlaying(false);

    try {
      // Parse input values
      const parsedInputs = {};
      inputFields.forEach(field => {
        parsedInputs[field.name] = parseInputValue(field, inputValues[field.name]);
      });

      // Create tracer and execute code
      const tracer = createStackQueueTracer();
      const executionResult = tracer.execute(code, parsedInputs);

      if (!executionResult.success) {
        setError(executionResult.error || 'Execution failed');
        setTrace([]);
        setStructure(null);
        return;
      }

      // Set trace and final structure
      const finalTrace = executionResult.trace || [];
      setTrace(finalTrace);
      
      // Get final structure from last trace step
      let finalStructure = [];
      if (finalTrace.length > 0) {
        const lastStep = finalTrace[finalTrace.length - 1];
        finalStructure = lastStep.state || lastStep.heapArray || [];
      }
      setStructure(finalStructure);
      
      setStructureType(executionResult.structureType || 'stack');
      setResult(executionResult.result);
      setCurrentStep(0);

    } catch (err) {
      setError(err.message);
      setTrace([]);
      setStructure(null);
      console.error('Visualization error:', err);
    }
  }, [code, inputValues, inputFields, activeProblem]);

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

  // Visualizer keyboard shortcuts
  useKeyboardShortcuts({
    ' ': () => {
      if (trace.length > 0) {
        isPlaying ? handlePause() : handlePlay();
      }
    },
    'ArrowRight': () => trace.length > 0 && handleStepForward(),
    'ArrowLeft': () => trace.length > 0 && handleStepBack(),
    'ArrowUp': () => setSpeed(prev => Math.max(50, prev - 50)),
    'ArrowDown': () => setSpeed(prev => Math.min(1000, prev + 50)),
    'r': () => trace.length > 0 && handleReset(),
    'c': () => handleOpenChallengeSelector()
  });

  // Get current structure state at current step
  const getCurrentStructure = () => {
    if (!trace || trace.length === 0 || currentStep < 0) {
      return structure || [];
    }
    
    const step = trace[currentStep];
    return step?.state || step?.heapArray || structure || [];
  };

  return (
    <div className="app-layout" id="stack-queue-page">
      {/* Sidebar */}
      <aside className="sidebar" id="sidebar">
        <div className="sidebar-header">
          <h2>Stack & Queue</h2>
        </div>
        
        {/* Tab Selector */}
        <div className="sidebar-tabs">
          <button
            className={`tab-button ${activeTab === 'problems' ? 'active' : ''}`}
            onClick={() => setActiveTab('problems')}
          >
            Problems
          </button>
          <button
            className={`tab-button ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
          >
            Info
          </button>
        </div>

        <div className="sidebar-content">
          {/* Problems Tab */}
          {activeTab === 'problems' && (
            <>
              {stackQueueProblems.map((problem) => (
                <div
                  key={problem.id}
                  className={`problem-card ${activeProblem === problem.id ? 'active' : ''}`}
                  onClick={() => setActiveProblem(problem.id)}
                  id={`problem-${problem.id}`}
                >
                  <span className="problem-title">{problem.title}</span>
                  <div className="problem-meta">
                    <span className={`badge badge-${problem.difficulty}`}>
                      {problem.difficulty}
                    </span>
                    <span className="badge badge-structure">
                      {problem.structureType}
                    </span>
                  </div>
                  {problem.description && (
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                      {problem.description}
                    </p>
                  )}
                </div>
              ))}
            </>
          )}

          {/* Info Tab */}
          {activeTab === 'info' && (
            <div style={{ padding: '1rem' }}>
              <div className="info-section">
                <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>📚 Stack (LIFO)</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Last In, First Out. Push and pop from the top.
                </p>
              </div>
              
              <div className="info-section" style={{ marginTop: '1rem' }}>
                <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>🚶 Queue (FIFO)</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  First In, First Out. Enqueue at rear, dequeue from front.
                </p>
              </div>
              
              <div className="info-section" style={{ marginTop: '1rem' }}>
                <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>↔️ Deque</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Double-ended queue. Add/remove from both ends.
                </p>
              </div>
              
              <div className="info-section" style={{ marginTop: '1rem' }}>
                <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>⭐ Priority Queue</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Heap-based queue. Extract min/max element first.
                </p>
              </div>
            </div>
          )}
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
            {!activeProblem ? (
              <div className="empty-state">
                <span className="empty-icon">📚</span>
                <h3>Select a Problem</h3>
                <p>Choose a stack/queue problem from the sidebar to get started.</p>
                <div className="info-box" style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <strong>💡 Available structures:</strong>
                  <br />• Stack (LIFO)
                  <br />• Queue (FIFO)
                  <br />• Deque (Double-ended)
                  <br />• Priority Queue (Heap)
                </div>
              </div>
            ) : trace.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🔍</span>
                <h3>Ready to Visualize</h3>
                <p>Click the <strong>Visualize</strong> button to run the algorithm and see operations step by step.</p>
              </div>
            ) : (
              <StackQueueCanvas 
                trace={trace}
                currentStep={currentStep}
                structure={getCurrentStructure()}
                structureType={structureType}
              />
            )}

            {trace.length > 0 && (
              <div className="viz-legend animate-in">
                <div className="legend-item">
                  <div className="legend-color" style={{ background: '#8b5cf6' }} />
                  <span>Element</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: '#34d399' }} />
                  <span>Inserting</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: '#f472b6' }} />
                  <span>Removing</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: '#fbbf24' }} />
                  <span>Active</span>
                </div>
              </div>
            )}
            
            {result && (
              <div className="result-panel animate-in" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Result:</h4>
                <pre style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'pre-wrap' }}>
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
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
            visualizerName="stackQueue"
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
            visualizerName="stackQueue"
            challenge={currentChallenge}
            onComplete={handleChallengeComplete}
            onClose={handleCloseChallenge}
          />
        </div>
      )}
    </div>
  );
}
