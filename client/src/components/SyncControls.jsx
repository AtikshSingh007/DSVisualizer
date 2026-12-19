import { useState } from 'react';
import '../styles/SyncControls.css';

/**
 * SyncControls - Synchronized playback controls for comparison mode
 * Supports both synchronized and independent control modes
 */
export default function SyncControls({
  currentStep,
  maxSteps,
  isPlaying,
  speed,
  syncMode,
  onPlay,
  onPause,
  onStepForward,
  onStepBack,
  onReset,
  onSpeedChange,
  onSyncModeChange,
  leftSteps = 0,
  rightSteps = 0
}) {
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  const speedOptions = [
    { label: '0.25x', value: 1200 },
    { label: '0.5x', value: 600 },
    { label: '1x', value: 300 },
    { label: '1.5x', value: 200 },
    { label: '2x', value: 150 },
    { label: '3x', value: 100 }
  ];

  const currentSpeedLabel = speedOptions.find(s => s.value === speed)?.label || '1x';

  const progress = maxSteps > 0 ? ((currentStep + 1) / maxSteps) * 100 : 0;

  return (
    <div className="sync-controls">
      {/* Main Controls Section */}
      <div className="sync-controls-main">
        {/* Playback Buttons */}
        <div className="playback-buttons">
          <button
            onClick={onReset}
            className="control-btn reset-btn"
            title="Reset to start"
            disabled={maxSteps === 0}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>

          <button
            onClick={onStepBack}
            className="control-btn step-btn"
            title="Step backward"
            disabled={currentStep === 0 || maxSteps === 0}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 19 2 12 11 5 11 19" />
              <polygon points="22 19 13 12 22 5 22 19" />
            </svg>
          </button>

          {isPlaying ? (
            <button
              onClick={onPause}
              className="control-btn play-pause-btn pause-btn"
              title="Pause"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            </button>
          ) : (
            <button
              onClick={onPlay}
              className="control-btn play-pause-btn play-btn"
              title="Play"
              disabled={maxSteps === 0}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>
          )}

          <button
            onClick={onStepForward}
            className="control-btn step-btn"
            title="Step forward"
            disabled={currentStep >= maxSteps - 1 || maxSteps === 0}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="13 19 22 12 13 5 13 19" />
              <polygon points="2 19 11 12 2 5 2 19" />
            </svg>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="step-counter">
            <span className="current-step">{currentStep + 1}</span>
            <span className="step-separator">/</span>
            <span className="total-steps">{maxSteps}</span>
          </div>
          
          <div className="progress-bar-container">
            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${progress}%` }}
              />
            </div>
            
            {/* Individual algorithm progress indicators */}
            {!syncMode && leftSteps > 0 && rightSteps > 0 && (
              <div className="individual-progress">
                <div className="progress-indicator left-progress">
                  <span className="progress-label">L:</span>
                  <span className="progress-value">
                    {Math.min(currentStep + 1, leftSteps)}/{leftSteps}
                  </span>
                </div>
                <div className="progress-indicator right-progress">
                  <span className="progress-label">R:</span>
                  <span className="progress-value">
                    {Math.min(currentStep + 1, rightSteps)}/{rightSteps}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Speed Control */}
        <div className="speed-control">
          <button
            onClick={() => setShowSpeedMenu(!showSpeedMenu)}
            className="speed-btn"
            title="Playback speed"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>{currentSpeedLabel}</span>
          </button>
          
          {showSpeedMenu && (
            <>
              <div 
                className="speed-menu-backdrop" 
                onClick={() => setShowSpeedMenu(false)}
              />
              <div className="speed-menu">
                {speedOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      onSpeedChange(option.value);
                      setShowSpeedMenu(false);
                    }}
                    className={`speed-option ${speed === option.value ? 'active' : ''}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Sync Mode Toggle */}
      <div className="sync-mode-toggle">
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={syncMode}
            onChange={(e) => onSyncModeChange(e.target.checked)}
            className="toggle-checkbox"
          />
          <span className="toggle-slider"></span>
          <span className="toggle-text">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 4v6h-6" />
              <path d="M1 20v-6h6" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            {syncMode ? 'Synchronized' : 'Independent'}
          </span>
        </label>
      </div>
    </div>
  );
}
