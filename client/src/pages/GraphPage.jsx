import { useState, useRef, useEffect, useCallback } from 'react';
import CodeEditor from '../components/CodeEditor';
import InputPanel from '../components/InputPanel';
import StepControls from '../components/StepControls';
import GraphCanvas from '../components/GraphCanvas';
import createGraphTracer from '../engine/graphTracer';
import graphProblems from '../engine/graphProblems';
import { useChallenges } from '../context/ChallengeContext';
import Challenge, { ChallengeButton, ChallengeSelector } from '../components/Challenge';
import { getChallengesByVisualizer } from '../data/challenges';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';

const CUSTOM_STARTER = `function solve(graph, inputs, visitNode, traverseEdge, createTracedStructure) {
  // Write your graph algorithm here.
  // 'graph' will be your adjacency list
  // Use visitNode(node) to highlight node visits
  // Use traverseEdge(from, to) to highlight edge traversals
  // Use createTracedStructure(array, 'name') to trace array operations
  //
  // Example: Simple BFS
  const { n, start } = inputs;
  
  // Define your adjacency list
  const adjacencyList = [
    [1, 2],
    [0, 3],
    [0, 3],
    [1, 2]
  ];
  
  const visited = createTracedStructure(new Array(n).fill(false), 'visited');
  const queue = [start];
  visited[start] = true;
  
  while (queue.length > 0) {
    const node = queue.shift();
    visitNode(node);
    
    for (const neighbor of adjacencyList[node]) {
      traverseEdge(node, neighbor);
      if (!visited[neighbor]) {
        visited[neighbor] = true;
        queue.push(neighbor);
      }
    }
  }
  
  return { visited, adjacencyList };
}`;

const CUSTOM_INPUTS = [
  { name: 'n', label: 'Number of Nodes', type: 'number', defaultValue: 4 },
  { name: 'start', label: 'Start Node', type: 'number', defaultValue: 0 }
];

export default function GraphPage() {
  // Active problem state
  const [activeProblem, setActiveProblem] = useState('bfs');
  const [code, setCode] = useState('');
  const [inputFields, setInputFields] = useState([]);
  const [inputValues, setInputValues] = useState({});

  // Visualization state
  const [trace, setTrace] = useState([]);
  const [graph, setGraph] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [error, setError] = useState(null);

  // Challenge mode state
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const { recordAttempt, getVisualizerStats } = useChallenges();

  const challenges = getChallengesByVisualizer('graph');
  const visualizerStats = getVisualizerStats('graph', challenges.length);

  const playTimer = useRef(null);

  // Load problem when selected
  useEffect(() => {
    if (activeProblem === 'custom') {
      setCode(CUSTOM_STARTER);
      setInputFields(CUSTOM_INPUTS);
      const defaults = {};
      CUSTOM_INPUTS.forEach(f => defaults[f.name] = f.defaultValue);
      setInputValues(defaults);
    } else {
      const problem = graphProblems.find(p => p.id === activeProblem);
      if (problem) {
        setCode(problem.code);
        setInputFields(problem.inputFields);
        const defaults = {};
        problem.inputFields.forEach(f => defaults[f.name] = f.defaultValue);
        setInputValues(defaults);
      }
    }
    // Reset visualization
    setTrace([]);
    setGraph(null);
    setCurrentStep(0);
    setIsPlaying(false);
    setError(null);
  }, [activeProblem]);

  // Run visualization
  const runVisualization = useCallback(() => {
    setError(null);
    setIsPlaying(false);

    const tracer = createGraphTracer();
    const result = tracer.execute(code, inputValues);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setTrace(result.trace);
    setGraph(result.graph);
    setCurrentStep(0);

    // Auto-play after a short delay
    setTimeout(() => {
      setIsPlaying(true);
    }, 300);
  }, [code, inputValues]);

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

  const currentProblem = activeProblem === 'custom'
    ? { title: 'Custom Graph Algorithm', description: 'Write your own graph algorithm and visualize it.', approach: '' }
    : graphProblems.find(p => p.id === activeProblem);

  return (
    <div className="app-layout" id="graph-page">
      {/* Sidebar */}
      <aside className="sidebar" id="sidebar">
        <div className="sidebar-header">
          <h2>Graph Algorithms</h2>
        </div>
        <div className="sidebar-content">
          <div
            className={`problem-card ${activeProblem === 'custom' ? 'active' : ''}`}
            onClick={() => setActiveProblem('custom')}
            id="btn-custom-code"
          >
            <span className="problem-title">✏️ Custom Code</span>
            <div className="problem-meta">
              <span className="badge badge-1d">custom</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                Write your own algorithm
              </span>
            </div>
          </div>

          {graphProblems.map((problem) => (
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
            {currentProblem && (
              <div className="dp-description animate-in">
                <h3>{currentProblem.title}</h3>
                <p>{currentProblem.description}</p>
                {currentProblem.approach && (
                  <div className="approach">{currentProblem.approach}</div>
                )}
              </div>
            )}

            {trace.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🔍</span>
                <h3>Ready to Visualize</h3>
                <p>Click the <strong>Visualize</strong> button to run your graph algorithm and see nodes and edges light up step by step.</p>
                <div className="info-box" style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <strong>💡 Tip:</strong> Define your adjacency list inside the solve function as an array of arrays.
                  <br />Example: <code>[[1,2], [0,3], [0,3], [1,2]]</code>
                </div>
              </div>
            ) : (
              <GraphCanvas
                trace={trace}
                currentStep={currentStep}
                graph={graph}
              />
            )}

            {trace.length > 0 && (
              <div className="viz-legend animate-in">
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--bg-tertiary)' }} />
                  <span>Unvisited</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-primary)' }} />
                  <span>Visited</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-warning)' }} />
                  <span>Current</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-primary)', opacity: 0.6 }} />
                  <span>Traversed Edge</span>
                </div>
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
            visualizerName="graph"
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
            visualizerName="graph"
            challenge={currentChallenge}
            onComplete={handleChallengeComplete}
            onClose={handleCloseChallenge}
          />
        </div>
      )}
    </div>
  );
}
