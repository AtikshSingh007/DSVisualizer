import { useState, useRef, useEffect, useCallback } from 'react';
import Sidebar from '../components/Sidebar';
import CodeEditor from '../components/CodeEditor';
import InputPanel from '../components/InputPanel';
import StepControls from '../components/StepControls';
import DPGrid1D from '../components/DPGrid1D';
import DPGrid2D from '../components/DPGrid2D';
import createDPTracer from '../engine/dpTracer';
import csesProblems from '../engine/csesProblems';
import { useChallenges } from '../context/ChallengeContext';
import Challenge, { ChallengeButton, ChallengeSelector } from '../components/Challenge';
import { getChallengesByVisualizer } from '../data/challenges';
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts';

const CUSTOM_STARTER = `function solve(dp, inputs) {
  // Write your DP logic here.
  // 'dp' is a traced array — reads and writes are tracked automatically.
  // 'inputs' contains your input variables.
  //
  // Example: Fibonacci
  const { n } = inputs;
  dp[0] = 0;
  dp[1] = 1;
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp;
}`;

const CUSTOM_INPUTS = [
  { name: 'n', label: 'n', type: 'number', defaultValue: 10 }
];

export default function DPPage() {
  // Active problem state
  const [activeProblem, setActiveProblem] = useState('dice-combinations');
  const [code, setCode] = useState('');
  const [inputFields, setInputFields] = useState([]);
  const [inputValues, setInputValues] = useState({});

  // Visualization state
  const [trace, setTrace] = useState([]);
  const [dependencies, setDependencies] = useState({});
  const [is2D, setIs2D] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedCell, setSelectedCell] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(200);
  const [error, setError] = useState(null);

  // Challenge mode state
  const [showChallengeSelector, setShowChallengeSelector] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const { recordAttempt, getVisualizerStats } = useChallenges();

  const challenges = getChallengesByVisualizer('dp');
  const visualizerStats = getVisualizerStats('dp', challenges.length);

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
      const problem = csesProblems.find(p => p.id === activeProblem);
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
    setDependencies({});
    setCurrentStep(0);
    setSelectedCell(null);
    setIsPlaying(false);
    setError(null);
  }, [activeProblem]);

  // Run visualization
  const runVisualization = useCallback(() => {
    setError(null);
    setSelectedCell(null);
    setIsPlaying(false);

    const tracer = createDPTracer();
    const result = tracer.execute(code, inputValues);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setTrace(result.trace);
    setDependencies(result.dependencies);
    setIs2D(result.is2D);
    setCurrentStep(0);

    // Auto-play after a short delay
    setTimeout(() => {
      setIsPlaying(true);
    }, 300);
  }, [code, inputValues]);

  // Playback logic
  useEffect(() => {
    if (isPlaying && currentStep < trace.length) {
      playTimer.current = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, speed);
    } else if (currentStep >= trace.length) {
      setIsPlaying(false);
    }

    return () => {
      if (playTimer.current) clearTimeout(playTimer.current);
    };
  }, [isPlaying, currentStep, trace.length, speed]);

  const handlePlay = () => {
    if (currentStep >= trace.length) setCurrentStep(0);
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);

  const handleStepForward = () => {
    setIsPlaying(false);
    setCurrentStep(prev => Math.min(prev + 1, trace.length));
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setSelectedCell(null);
  };

  const handleRunAll = () => {
    runVisualization();
  };

  const handleCellClick = (key) => {
    setSelectedCell(selectedCell === key ? null : key);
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

  const currentProblem = activeProblem === 'custom'
    ? { title: 'Custom Code', description: 'Write your own DP solution and visualize it.', approach: '' }
    : csesProblems.find(p => p.id === activeProblem);

  // Generate 2D labels for certain problems
  const get2DLabels = () => {
    if (!currentProblem) return null;
    if (activeProblem === 'edit-distance') {
      const s1 = inputValues.str1 || '';
      const s2 = inputValues.str2 || '';
      return {
        rowLabels: ['ε', ...s1.split('')],
        colLabels: ['ε', ...s2.split('')],
      };
    }
    if (activeProblem === 'book-shop') {
      const prices = inputValues.prices || [];
      return {
        rowLabels: ['—', ...prices.map((p, i) => `B${i+1}`)],
        colLabels: Array.from({ length: (inputValues.budget || 0) + 1 }, (_, i) => `$${i}`),
      };
    }
    return null;
  };

  return (
    <div className="app-layout" id="dp-page">
      <Sidebar
        activeProblem={activeProblem}
        onSelectProblem={setActiveProblem}
        onCustomMode={() => setActiveProblem('custom')}
      />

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
                <span className="empty-icon">▶️</span>
                <h3>Ready to Visualize</h3>
                <p>Click the <strong>Visualize</strong> button to run your DP code and see the array fill up step by step. Click on any cell to see its dependencies.</p>
              </div>
            ) : is2D ? (
              <DPGrid2D
                trace={trace}
                currentStep={currentStep}
                selectedCell={selectedCell}
                onCellClick={handleCellClick}
                dependencies={dependencies}
                labels={get2DLabels()}
              />
            ) : (
              <DPGrid1D
                trace={trace}
                currentStep={currentStep}
                selectedCell={selectedCell}
                onCellClick={handleCellClick}
                dependencies={dependencies}
              />
            )}

            {trace.length > 0 && (
              <div className="viz-legend animate-in">
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--cell-base)' }} />
                  <span>Base Case</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--cell-computed)' }} />
                  <span>Computed</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--cell-computing)' }} />
                  <span>Computing</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--cell-selected)' }} />
                  <span>Selected</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--cell-dependency)' }} />
                  <span>Dependency</span>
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
            visualizerName="dp"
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
            visualizerName="dp"
            challenge={currentChallenge}
            onComplete={handleChallengeComplete}
            onClose={handleCloseChallenge}
          />
        </div>
      )}
    </div>
  );
}
