import { useState, useRef, useEffect, useCallback } from 'react';
import CodeEditor from '../components/CodeEditor';
import InputPanel from '../components/InputPanel';
import StepControls from '../components/StepControls';
import TreeCanvas from '../components/TreeCanvas';
import createTreeTracer from '../engine/treeTracer';
import treeProblems from '../engine/treeProblems';
import { useChallenges } from '../context/ChallengeContext';
import Challenge, { ChallengeButton, ChallengeSelector } from '../components/Challenge';
import { getChallengesByVisualizer } from '../data/challenges';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';

const CUSTOM_STARTER = `function solve(root, inputs, insertNode, deleteNode, searchNode, traverse, rotate) {
  // Write your tree algorithm here.
  // Available functions:
  // - insertNode(root, value, type): Insert into tree ('bst' or 'avl')
  // - deleteNode(root, value, type): Delete from tree
  // - searchNode(root, value): Search for a value
  // - traverse(root, order): Traverse tree ('inorder', 'preorder', 'postorder', 'levelorder')
  // - rotate(node, direction): Manual rotation ('left' or 'right')
  //
  // Example: Build a simple BST
  const { values } = inputs;
  
  for (const val of values) {
    root = insertNode(root, val, 'bst');
  }
  
  // Traverse the tree
  traverse(root, 'inorder');
  
  return { root };
}`;

const CUSTOM_INPUTS = [
  { 
    name: 'values', 
    label: 'Node Values (comma-separated)', 
    type: 'array', 
    defaultValue: [50, 30, 70, 20, 40, 60, 80] 
  }
];

const treeTypes = [
  { id: 'binary-tree', title: 'Binary Tree', category: 'structure' },
  { id: 'bst', title: 'Binary Search Tree', category: 'structure' },
  { id: 'heap', title: 'Min/Max Heap', category: 'structure' },
  { id: 'trie', title: 'Trie', category: 'structure' }
];

export default function TreePage() {
  // Active problem state
  const [activeProblem, setActiveProblem] = useState('bst-insert');
  const [activeTab, setActiveTab] = useState('problems'); // 'problems' or 'types'
  const [code, setCode] = useState('');
  const [inputFields, setInputFields] = useState([]);
  const [inputValues, setInputValues] = useState({});

  // Visualization state
  const [trace, setTrace] = useState([]);
  const [tree, setTree] = useState(null);
  const [treeType, setTreeType] = useState('BST');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(400);
  const [error, setError] = useState(null);

  // Challenge mode state
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const { recordAttempt, getVisualizerStats } = useChallenges();
  
  const challenges = getChallengesByVisualizer('tree');
  const visualizerStats = getVisualizerStats('tree', challenges.length);

  const playTimer = useRef(null);

  // Load problem when selected
  useEffect(() => {
    if (activeProblem === 'custom') {
      setCode(CUSTOM_STARTER);
      setInputFields(CUSTOM_INPUTS);
      setInputValues({ values: [50, 30, 70, 20, 40, 60, 80] });
    } else {
      const problem = treeProblems.find(p => p.id === activeProblem);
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
    setTree(null);
    setCurrentStep(0);
    setIsPlaying(false);
    setError(null);
  }, [activeProblem]);

  // Run visualization
  const runVisualization = useCallback(() => {
    setError(null);
    setIsPlaying(false);

    try {
      const tracer = createTreeTracer();
      const result = tracer.execute(code, inputValues);
      
      if (!result.success) {
        setError(result.error);
        return;
      }

      setTrace(result.trace);
      setTree(result.root);
      setTreeType(result.treeType || 'BST');
      setCurrentStep(0);

      // Auto-play after a short delay
      setTimeout(() => {
        setIsPlaying(true);
      }, 300);
    } catch (err) {
      setError(err.message || 'An error occurred while running the visualization');
    }
  }, [code, inputValues]);

  // Playback logic
  useEffect(() => {
    if (isPlaying && currentStep < trace.length - 1) {
      playTimer.current = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, speed);
    } else if (currentStep >= trace.length - 1 && trace.length > 0) {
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
    ? { title: 'Custom Tree Code', description: 'Write your own tree algorithm and visualize it.', approach: '' }
    : treeProblems.find(p => p.id === activeProblem);

  return (
    <div className="app-layout" id="tree-page">
      {/* Sidebar */}
      <aside className="sidebar" id="sidebar">
        <div className="sidebar-header">
          <h2>Tree Visualizer</h2>
        </div>
        
        {/* Tab Navigation */}
        <div className="sidebar-tabs" style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          padding: '0 1rem', 
          marginBottom: '1rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <button
            className={`tab-button ${activeTab === 'problems' ? 'active' : ''}`}
            onClick={() => setActiveTab('problems')}
            style={{
              flex: 1,
              padding: '0.5rem',
              background: activeTab === 'problems' ? 'var(--bg-secondary)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'problems' ? '2px solid var(--accent-primary)' : '2px solid transparent',
              color: activeTab === 'problems' ? 'var(--text-primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              fontWeight: activeTab === 'problems' ? '600' : '400',
              transition: 'all 0.2s'
            }}
          >
            Problems
          </button>
          <button
            className={`tab-button ${activeTab === 'types' ? 'active' : ''}`}
            onClick={() => setActiveTab('types')}
            style={{
              flex: 1,
              padding: '0.5rem',
              background: activeTab === 'types' ? 'var(--bg-secondary)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'types' ? '2px solid var(--accent-primary)' : '2px solid transparent',
              color: activeTab === 'types' ? 'var(--text-primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              fontWeight: activeTab === 'types' ? '600' : '400',
              transition: 'all 0.2s'
            }}
          >
            Types
          </button>
        </div>

        <div className="sidebar-content">
          {/* Custom Code Option */}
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

          {/* Tree Problems Tab */}
          {activeTab === 'problems' && treeProblems.filter(p => p.id !== 'custom').map((problem) => (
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
                <span className={`badge badge-tree`} style={{
                  background: problem.type === 'avl' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(139, 92, 246, 0.12)',
                  color: problem.type === 'avl' ? 'var(--accent-tertiary)' : 'var(--accent-primary)'
                }}>
                  {problem.type}
                </span>
              </div>
            </div>
          ))}

          {/* Tree Types Tab */}
          {activeTab === 'types' && treeTypes.map((type) => (
            <div
              key={type.id}
              className={`problem-card ${activeProblem === type.id ? 'active' : ''}`}
              onClick={() => setActiveProblem(type.id)}
              id={`type-${type.id}`}
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            >
              <span className="problem-title">{type.title}</span>
              <div className="problem-meta">
                <span className={`badge badge-${type.category}`}>
                  {type.category}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                  Coming soon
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
                <span className="empty-icon">🌳</span>
                <h3>Ready to Visualize</h3>
                <p>Click the <strong>Visualize</strong> button to run your tree algorithm and see nodes light up as they're visited.</p>
                <div className="info-box" style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <strong>💡 Tip:</strong> Use the available functions to build and manipulate trees.
                  <br />
                  <code>insertNode(root, value, type)</code> - Insert nodes
                  <br />
                  <code>traverse(root, order)</code> - Traverse the tree
                  <br />
                  <code>searchNode(root, value)</code> - Search for values
                </div>
              </div>
            ) : (
              <TreeCanvas 
                trace={trace}
                currentStep={currentStep}
                root={tree}
                treeType={treeType.toLowerCase()}
              />
            )}

            {trace.length > 0 && (
              <div className="viz-legend animate-in">
                <div className="legend-item">
                  <div className="legend-color" style={{ background: '#374151' }} />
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
                  <div className="legend-color" style={{ background: 'var(--accent-success)' }} />
                  <span>Inserting</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-secondary)' }} />
                  <span>Deleting</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--accent-tertiary)' }} />
                  <span>Rotating</span>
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
            visualizerName="tree"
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
            visualizerName="tree"
            challenge={currentChallenge}
            onComplete={handleChallengeComplete}
            onClose={handleCloseChallenge}
          />
        </div>
      )}
    </div>
  );
}
