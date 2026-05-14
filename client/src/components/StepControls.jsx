export default function StepControls({
  currentStep,
  totalSteps,
  isPlaying,
  speed,
  onPlay,
  onPause,
  onStepForward,
  onStepBack,
  onReset,
  onSpeedChange,
  onRunAll,
}) {
  return (
    <div className="viz-toolbar" id="step-controls">
      <button className="btn btn-primary" onClick={onRunAll} id="btn-visualize">
        ▶ Visualize
      </button>

      <div style={{ width: 1, height: 24, background: 'var(--border-color)' }} />

      <button className="btn btn-icon btn-sm" onClick={onReset} title="Reset" id="btn-reset">
        ⏮
      </button>
      <button className="btn btn-icon btn-sm" onClick={onStepBack} title="Step Back" id="btn-step-back">
        ◀
      </button>
      {isPlaying ? (
        <button className="btn btn-icon btn-sm" onClick={onPause} title="Pause" id="btn-pause">
          ⏸
        </button>
      ) : (
        <button className="btn btn-icon btn-sm" onClick={onPlay} title="Play" id="btn-play">
          ⏵
        </button>
      )}
      <button className="btn btn-icon btn-sm" onClick={onStepForward} title="Step Forward" id="btn-step-forward">
        ▶
      </button>

      <span className="step-info">
        Step {currentStep} / {totalSteps}
      </span>

      <div className="speed-control">
        <label>Speed</label>
        <input
          type="range"
          className="speed-slider"
          min="50"
          max="1000"
          step="50"
          value={1050 - speed}
          onChange={(e) => onSpeedChange(1050 - Number(e.target.value))}
          id="speed-slider"
        />
      </div>
    </div>
  );
}
