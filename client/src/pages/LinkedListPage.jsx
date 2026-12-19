import { useState, useRef, useEffect, useCallback } from 'react';
import CodeEditor from '../components/CodeEditor';
import InputPanel from '../components/InputPanel';
import StepControls from '../components/StepControls';
import LinkedListCanvas from '../components/LinkedListCanvas';
import { createLinkedListTracer } from '../engine/linkedListTracer';
import linkedListProblemsData from '../engine/linkedListProblems';
import { useChallenges } from '../context/ChallengeContext';
import Challenge, { ChallengeButton, ChallengeSelector } from '../components/Challenge';
import { getChallengesByVisualizer } from '../data/challenges';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';

// Add custom problem to the problems list
const linkedListProblems = linkedListProblemsData;

const LIST_TYPES = [
  { id: 'singly', label: 'Singly Linked List', icon: '→' },
  { id: 'doubly', label: 'Doubly Linked List', icon: '⇄' },
  { id: 'circular', label: 'Circular Linked List', icon: '↻' }
];

export default function LinkedListPage() {
  // Active problem and list type state
  const [activeProblem, setActiveProblem] = useState('singly-insert-delete');
  const [listType, setListType] = useState('singly');
  const [code, setCode] = useState('');
  const [inputFields, setInputFields] = useState([]);
  const [inputValues, setInputValues] = useState({});

  // Visualization state
  const [trace, setTrace] = useState([]);
  const [list, setList] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [error, setError] = useState(null);

  // Challenge mode state
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const { recordAttempt, getVisualizerStats } = useChallenges();
  
  const challenges = getChallengesByVisualizer('linkedList');
  const visualizerStats = getVisualizerStats('linkedList', challenges.length);

  const playTimer = useRef(null);

  // Load problem when selected
  useEffect(() => {
    const problem = linkedListProblems.find(p => p.id === activeProblem);
    if (problem) {
      setCode(problem.code);
      
      // Parse input fields to handle array type
      const parsedFields = problem.inputFields.map(field => {
        if (field.type === 'array') {
          return {
            ...field,
            type: 'text',
            defaultValue: Array.isArray(field.defaultValue) 
              ? field.defaultValue.join(',')
              : field.defaultValue,
            parse: (val) => {
              if (typeof val === 'string') {
                return val.split(',').map(v => {
                  const num = parseInt(v.trim());
                  return isNaN(num) ? v.trim() : num;
                }).filter(v => v !== '');
              }
              return val;
            }
          };
        }
        return field;
      });
      
      setInputFields(parsedFields);
      
      const defaults = {};
      parsedFields.forEach(f => {
        defaults[f.name] = f.parse ? f.parse(f.defaultValue) : f.defaultValue;
      });
      setInputValues(defaults);
    }
    
    // Reset visualization
    setTrace([]);
    setList(null);
    setCurrentStep(0);
    setIsPlaying(false);
    setError(null);
  }, [activeProblem]);

  // Run visualization
  const runVisualization = useCallback(() => {
    setError(null);
    setIsPlaying(false);

    try {
      // Create tracer instance
      const tracer = createLinkedListTracer();
      
      // Execute user code with tracer
      const result = tracer.execute(code, inputValues);
      
      if (!result.success) {
        setError(result.error || 'An error occurred during execution');
        return;
      }
      
      // Set trace and final list
      setTrace(result.trace);
      setList(result.head);
      setCurrentStep(0);
      
      // Auto-play after a short delay
      if (result.trace.length > 0) {
        setTimeout(() => {
          setIsPlaying(true);
        }, 300);
      }
    } catch (err) {
      setError(`Execution error: ${err.message}`);
      console.error('Linked list execution error:', err);
    }
  }, [code, inputValues, listType]);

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

  // Challenge handlers
  const handleOpenChallengeSelector = () => {
    setShowChallengeSelector(true);
  };

  const handleSelectChallenge = (challenge) => {
    setCurrentChallenge(challenge);
    setShowChallengeSelector(false);
    setShowChallenge(true);
  };

  const handleCloseChallenge = () => {
    setShowChallenge(false);
    setCurrentChallenge(null);
  };

  const handleChallengeComplete = (challengeId, result) => {
    recordAttempt('linkedList', challengeId, result);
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

  const currentProblem = linkedListProblems.find(p => p.id === activeProblem);

  return (
    <div className="app-layout" id="linked-list-page">
      {/* Sidebar */}
      <aside className="sidebar" id="sidebar">
        <div className="sidebar-header">
          <h2>Linked List</h2>
        </div>

        {/* List Type Selector */}
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">List Type</h3>
          <div className="list-type-selector">
            {LIST_TYPES.map((type) => (
              <button
                key={type.id}
                className={`list-type-btn ${listType === type.id ? 'active' : ''}`}
                onClick={() => setListType(type.id)}
                id={`btn-list-type-${type.id}`}
              >
                <span className="list-type-icon">{type.icon}</span>
                <span className="list-type-label">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-content">
          {/* Problem List */}
          {linkedListProblems.map((problem) => (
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
                <span className="badge badge-graph">
                  {problem.category}
                </span>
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
            stats={visualizerStats}
            onClick={handleOpenChallengeSelector} 
            challengeCount={challenges.length}
          />

          {error && (
            <div className="error-banner" id="error-banner">
              ⚠️ {error}
            </div>
          )}

          <div className="viz-canvas" id="viz-canvas">
            {currentProblem && (
              <div className="dp-description animate-in">
                <h3>{currentProblem.title}</h3>
                <p>{currentProblem.description}</p>
                {currentProblem.approach && (
                  <div className="approach">{currentProblem.approach}</div>
                )}
                <div className="info-box" style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
                  <strong>Current List Type:</strong> {LIST_TYPES.find(t => t.id === listType)?.label}
                </div>
              </div>
            )}

            {trace.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🔗</span>
                <h3>Ready to Visualize</h3>
                <p>Click the <strong>Visualize</strong> button to run your linked list algorithm and see operations step by step.</p>
                <div className="info-box" style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <strong>💡 Tip:</strong> {currentProblem?.approach || 'Select a problem from the sidebar to get started.'}
                  <br />
                  <strong>List Type:</strong> {LIST_TYPES.find(t => t.id === listType)?.label}
                </div>
              </div>
            ) : (
              <LinkedListCanvas 
                trace={trace}
                currentStep={currentStep}
                head={list}
                listType={listType}
              />
            )}

            {trace.length > 0 && (
              <div className="viz-legend animate-in">
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--bg-tertiary)' }} />
                  <span>Normal Node</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-warning)' }} />
                  <span>Current Node</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-primary)' }} />
                  <span>Modified Node</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-success)' }} />
                  <span>Target Node</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Challenge System */}
      {showChallengeSelector && (
        <ChallengeSelector
          challenges={challenges}
          visualizerStats={visualizerStats}
          onSelectChallenge={handleSelectChallenge}
          onClose={() => setShowChallengeSelector(false)}
        />
      )}

      {showChallenge && currentChallenge && (
        <Challenge
          challenge={currentChallenge}
          onComplete={handleChallengeComplete}
          onClose={handleCloseChallenge}
        />
      )}
    </div>
  );
}
